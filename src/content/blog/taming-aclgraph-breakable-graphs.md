---
slug: taming-aclgraph-breakable-graphs
title: "Taming ACLGraph in Diffusion Transformers: Breakable Graphs, Pool Isolation & Silent CFG Corruption"
titleZh: "昇腾 DiT 图编译踩坑实录：Breakable Graph 分段捕获、跨图内存池污染与静默 CFG 归零"
date: "2026-10-08"
author: "MindIE SD Compiler Team"
authorRole: "FX Pattern Fusion & ACLGraph Engineering"
authorInitials: "MC"
sourceDoc: "Compiled from docs/zh/features/compilation.md"
category: "Compiler"
tags: [ACLGraph, torch.compile, Breakable Graph, Pattern Fusion, Debugging]
readTime: "9 min read"
metricBadge: "COMPILER WAR STORIES"
featured: false
summary: "Why static graph capture fails silently in real-world video diffusion pipelines—how cross-graph pool reuse produces 1e12 pointer-garbage shapes, how missing output clones zero out Classifier-Free Guidance without raising an error, and how Breakable Graph fixes partial capture."
summaryZh: "还原多模态扩散模型开启静态图捕获时的两大隐蔽杀手：跨图池复用导致的 1e12 垃圾 shape 崩溃，与不报错却让 CFG 引导归零的静态输出覆盖——以及 MindIE SD 3.2.0 的 Breakable Graph 分段捕获方案。"
---

## Beyond Happy-Path `torch.compile`

Wrapping a Diffusion Transformer in `torch.compile(..., backend=MindieSDBackend())` unlocks two complementary gains on Ascend NPUs:

1. **Inductor Pattern Fusion**: Fuses memory-bound elementwise and normalization chains (`RMSNorm`, `RoPE`, `AdaLayerNorm`, `FastGeLU`, `SwiGLU`, `Mul+Add`, `GELU+Quant`) into native AscendC/Triton kernels—with **13 new fusion switches** added in v3.2.0 for Wan2.2, MiniMax-H3, and Qwen-Image.
2. **ACLGraph / `npugraph_ex` Static Capture**: Records the compiled NPU command stream once and replays it with near-zero host dispatch latency.

In production serving, however, diffusion pipelines are **not** single static graphs. They run multiple prompt lengths, invoke the same transformer twice per step for Classifier-Free Guidance (CFG), and contain localized host syncs or dynamic control flow. Here are the **three nastiest failure modes** we encountered—and how MindIE SD v3.2.0 eliminates them by default.

## Bug #1: Cross-Graph Memory Pool Reuse → `1e12` Garbage Shapes

In `torch_npu`'s `npugraph_ex` backend, `reuse_graph_pool_in_same_fx` defaults to `True`: multiple ACLGraphs captured within the same FX graph share a single memory pool.

When a long-lived serving process handles **two different prompt lengths** (or re-captures on a changed resolution), the second graph reuses buffers belonging to the first graph. Any tensor crossing a graph boundary—most commonly a shape tensor materialized after `Tensor.tolist()` or a returned metadata buffer—can have its backing memory overwritten by pointer-magnitude garbage:

```text
# Real intermittent crash signatures observed under pool reuse:
RuntimeError: Dynamo failed to run FX node with fake tensors: call_method view(...)
RuntimeError: The size of tensor a (5736774568800) must match the size of tensor b (0)
RuntimeError: shape '[5833846557024, 34, 25, ...]' is invalid for input of size ...
```

Worse still, this failure is **non-deterministic**—a single smoke test often passes!

### MindIE SD v3.2.0 Fix
When `CompilationConfig.backend_mode = "npugraph_ex"`, MindIE SD automatically sets **`reuse_graph_pool_in_same_fx=False`** unless explicitly overridden (and emits an explicit risk warning if a user forces `True`). Each captured graph owns an isolated memory pool—eliminating cross-graph metadata corruption completely.

## Bug #2: The Silent Classifier-Free Guidance Killer (`clone_output=False`)

Even more dangerous than a crash is a **silent accuracy bug that looks "functional"**.

In `npugraph_ex`, `clone_output` defaults to `False`, meaning every graph replay writes directly into the **same static output buffer `B`** and returns a handle to `B`. Now trace what happens inside a single Classifier-Free Guidance (CFG) step when the same captured graph runs twice:

```python
noise_pred_cond   = model(x, context=text)   # writes into static buffer B
noise_pred_uncond = model(x, context=null)   # SAME graph -> overwrites buffer B!

# Both variables now alias the exact same memory address!
noise_pred = noise_pred_uncond + scale * (noise_pred_cond - noise_pred_uncond)
#          = noise_pred_uncond + scale * 0   <-- CFG guidance silently vanishes!
```

Zero exceptions are thrown. Because image conditioning (in I2V/FL2VA) is still present, the generated video **looks plausibly coherent at a glance**—the subject resembles the reference frame, yet motion freezes and text prompt adherence collapses as if `guidance_scale == 1.0`!

### MindIE SD v3.2.0 Fix
- On `npugraph_ex`, MindIE SD defaults **`clone_output=True`**.
- On `aclgraph_only` and `aclgraph_with_compile`, MindIE SD defaults **`safe_output_mode=True`**.
- Note that `clone_output=True` and `reuse_graph_pool_in_same_fx=False` solve **two orthogonal bugs**—neither replaces the other.

## Bug #3: Whole-Graph Capture Fails on One Uncapturable Op → Breakable Graph

Sometimes a 40-block DiT contains a single layer with dynamic indexing, host-side scalar inspection (like `aten._local_scalar_dense`), or custom communication that prevents whole-graph NPUGraph capture. Previously, one incompatible node forced the entire model back to eager dispatch.

MindIE SD v3.2.0 introduces **Breakable Graph** (`mindiesd/compilation/graph_splitter.py`): specify FX breakpoint node names via `aclgraph_breakpoints`, and MindIE SD slices the FX graph into sequential subgraphs captured independently:

```python
from mindiesd.compilation import CompilationConfig, MindieSDBackend
import torch

CompilationConfig.backend_mode = "aclgraph_only"
CompilationConfig.aclgraph_enable_patterns = True
# Specify FX node names (fx.Node.name) where new static segments begin
CompilationConfig.aclgraph_breakpoints = [
    "transformer_blocks_0",
    "transformer_blocks_12",
]

transformer = torch.compile(transformer, backend=MindieSDBackend())
```

### Zero-Copy Static Buffer Handoff & Strict Replay Guardrails
- **In-place segment handoff**: Upstream segments write outputs directly into pre-allocated static handoff buffers read by downstream segments—avoiding redundant inter-segment device copies.
- **Container & non-terminal output preservation**: Outputs produced by earlier segments remain tracked and reassembled into the original Python return structure.
- **Fail-fast contract**: Runtime shape, dtype, or captured scalar value mismatches (`int`/`bool`/`float`/`str` baked into kernel launch arguments) immediately raise an explicit `RuntimeError` rather than silently miscomputing.

## Quick Verification Checklist Before Shipping Compiled Graphs

1. **Separate warmup from profiling**: Always discard the initial capture/compile steps (up to 8 attempts by default) before collecting NPU traces.
2. **Verify CFG non-aliasing**: Check `noise_pred_cond.data_ptr() != noise_pred_uncond.data_ptr()` when enabling custom `npugraph_ex_options`.
3. **Gate numerical fidelity**: Run our `accuracy-gate` discipline—same-seed output comparison against eager mode before enabling opt-in precision-changing passes like `enable_gelu_quant_fusion` or `enable_rope_cast_fusion`.
