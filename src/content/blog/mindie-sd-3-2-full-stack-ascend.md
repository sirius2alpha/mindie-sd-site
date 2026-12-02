---
slug: mindie-sd-3-2-full-stack-ascend
title: "MindIE SD 3.2.0: Full-Stack Multimodal Acceleration on Ascend NPUs"
titleZh: "MindIE SD 3.2.0 全景解析：从 MXFP4 注意力、分段图编译到 Agent-Native 自动优化"
date: "2026-10-15"
author: "MindIE SD Core Team"
authorRole: "Huawei Ascend Multimodal Systems"
authorInitials: "MS"
sourceDoc: "Compiled from release_note.md (v3.2.0)"
category: "Release"
tags: [v3.2.0, Architecture, MXFP4, ACLGraph, Agent-Native]
readTime: "9 min read"
metricBadge: "v3.2.0 FLAGSHIP"
featured: true
coverImage: "./assets/architecture_en.png"
summary: "Inside MindIE SD v3.2.0: functional quant_attention (FP8/MXFP8/MXFP4), EagleQBSA block-sparse kernels, Four-Over-Six adaptive block scaling, usp_attention overlap, Breakable ACLGraph, and our 24-skill L1/L2/L3 Agent-Native optimization system."
summaryZh: "深度拆解 MindIE SD 3.2.0 全栈升级：quant_attention 函数式接口、EagleQBSA 混合精度块稀疏、Four-Over-Six 自适应量化、usp_attention 双流掩盖、Breakable ACLGraph 及 24 项三层 Agent 自动优化体系。"
---

## Why Multimodal Diffusion Needs a Full-Stack Engine

Modern video and multimodal diffusion models—from **Wan2.1/2.2** and **HunyuanVideo-1.5** to the 33B omnidirectional audio-video **MiniMax-H3** and **Qwen-Image-2.1**—push hardware to opposite extremes within a single forward pass:

- **Attention is quadratically compute- and bandwidth-bound** across mega-token spatiotemporal latent grids (`[t, h, w]`).
- **DiT modulation & normalization chains** (`AdaLayerNorm`, `RMSNorm`, `3D RoPE`, `SwiGLU`, residual gates) introduce hundreds of small memory-bound kernel launches per denoising step.
- **Multi-NPU scaling** collides with collective communication exposure, host-side launch overhead, and sustained AI Core thermal/TDP throttling on long-sequence videos.

**MindIE SD v3.2.0** addresses every layer of this stack natively on Huawei Ascend NPUs (Atlas 300I DUO, Atlas 800I A2, Atlas 800I A3 SuperNode, and Ascend 950PR/950DT), while maintaining clean decoupling so each capability works standalone or inside **vLLM-Omni**, **Cache-DiT**, **LightX2V**, and **DiffSynth-Engine**.

![MindIE SD Full-Stack Architecture](./assets/architecture_en.png)

## 1. Unified Quantized Attention & Adaptive MXFP4

One of the flagship additions in v3.2.0 is the public functional API `mindiesd.quant_attention`, unifying floating-point Q/K/V invocation across **FP8**, **MXFP8**, and **MXFP4** tiers with optional Q/K rotation matrices and window configuration:

```python
from mindiesd import FP8FAMode, OnlineQuantConfig, quant_attention

# High-throughput FP8 attention (C8V16 / tiling 512)
qcfg = OnlineQuantConfig(fp8_fa_mode=FP8FAMode.C8V16_TILING512)
out_fp8 = quant_attention(q, k, v, precision="fp8", layout="BNSD", quant_config=qcfg)

# Data-free MXFP4 attention on Ascend 950PR/950DT (MXAttention Qmax=7.25 + PNQ)
out_mxfp4 = quant_attention(q, k, v, precision="mxfp4", layout="BNSD")
```

For linear layers on Ascend 950PR/950DT, v3.2.0 ships **`quant_four_over_six_a5`** (`W4A4_MXFP4_FOUROVERSIX_DYNAMIC`): for every 32-element BF16 activation block, the custom kernel evaluates both D4 (Scale-to-4) and D6 (Scale-to-6) E8M0 scaling candidates and selects the lower reconstruction error per block—paired cleanly with `TimestepManager` to fall back sensitive early denoising steps to `W4A8` while keeping MXFP4 weights untouched in HBM.

## 2. Eagle Block-Sparse & FFN Kernels

Long-sequence video models require sparsity and quantization to compose rather than conflict. v3.2.0 introduces three major custom operator families in `csrc/ops/`:

| Operator / API | Capability | Hardware Target |
| :--- | :--- | :--- |
| `eagle_quant_block_sparse_attention` (EQBSA) | Mixed-precision block-sparse FA (Q/K INT8 + V FP8), routed via `rf_v3` `precision="mix"` | Atlas A2/A3 & Ascend 950 |
| `eagle_block_sparse_attention` (EBSA) | Non-quantized block-sparse FA with BlockK relaxed down to 64 (16-aligned) | Ascend NPU |
| `mindiesd.layers.eagle_ffn_linear` | Fuses `Linear → Act (GeLU/SiLU/SwiGLU) → Linear` into a single kernel launch | Ascend 950 (auto fallback on A2/A3) |
| `mul_add` & `norm_rope_concat` | Broadcast gated residual fusion + 3-in-1 LayerNorm/RMSNorm + RoPE + KV Concat | Ascend NPU |

Combined with `sparse_attention(..., video_spans=...)`, multi-clip video batches perform spatiotemporal permutation, global block selection, and original token restoration in a single RainFusion call while preserving dense computation for non-video tokens.

## 3. Compiler & Breakable ACLGraph

In `mindiesd.compilation`, `MindieSDBackend()` now provides a single unified `CompilationConfig.backend_mode` (`"default"`, `"aclgraph_only"`, `"aclgraph_with_compile"`, `"npugraph_ex"`), **13 new `FusionPatterns`** tailored for Wan2.2, MiniMax-H3, and Qwen-Image, plus **Breakable Graph** segmented capture (`aclgraph_breakpoints`) for models with localized graph breaks.

Just as importantly, v3.2.0 codifies hard-won production defaults for `npugraph_ex`:
- `reuse_graph_pool_in_same_fx=False` by default to prevent cross-graph buffer corruption on multi-prompt runs.
- `clone_output=True` by default to prevent silent CFG corruption when the same graph is replayed twice for `cond` and `uncond` inside a single step.

*(See our dedicated deep dive: [Taming ACLGraph & Compiler Pitfalls in Diffusion Transformers](#/blog/taming-aclgraph-breakable-graphs).)*

## 4. Single-Call USP Parallelism & mindie_bench

Multi-NPU sequence parallelism is consolidated into `mindiesd.layers.usp.usp_attention`: a single stateless call combining **Ulysses All-to-All**, **KV-AllGather**, **exposed-boundary FP8/MXFP8 communication quantization** (`comm_quant_scope="exposed"`), and **head-chunked dual-stream overlap** (`overlap=True`).

To guard kernel regressions systematically, v3.2.0 also debuts **`mindie_bench`** (`benchmarks/scripts/mindie_bench.py`) with `run`, `report`, and `compare` subcommands—sweeping FA, BSA, GMM, and MM kernels across sequence lengths and producing baseline snapshots, HTML/CSV reports, and CI threshold gates.

## 5. Agent-Native Auto-Optimization (`.agents/`)

Manual tuning across 30+ models, 4 serving frameworks, and 4 Ascend silicon generations does not scale. MindIE SD ships a repository-native **24-skill, 3-layer Agent architecture** directly under `.agents/`:

```text
L1 Orchestration (2):  model-auto-optimization · dev-workflow
L2 Domain Router (1):  performance-optimization (bottleneck-tag dispatch)
L3 Capabilities (21):  dit-perf-opt · dit-parallel-opt · vae-opt · host-opt
                       profiling-collect · profiling-analyze · fusion-scope-analyze
                       pattern-dev · operator-dev · aclgraph-dev · quantization-dev
                       perf-gate (same-window A/B) · accuracy-gate (3-tier gate) ...
```

Every optimization campaign progresses through deterministic stage gates (`S0 Prep → S1 DiT Fusion → S3 Parallel → S4 Lossy → S6 Non-DiT → Close`), enforcing two non-negotiable scientific contracts:

> **No claim enters the summary report without passing both `perf-gate` (same-window A/B with A/B/A drift check and noise-floor discipline) and `accuracy-gate` (bitwise equivalence for lossless rewrites, or calibrated quantitative + visual gates for lossy compression).**

## Getting Started

```bash
pip install mindiesd
```

Explore our [Interactive Stack Composer](#/#playground) to generate ready-to-run commands for **MiniMax-H3**, **Wan2.1/2.2**, **Qwen-Image-2.1**, and **FLUX.1-dev**, or dive straight into the research papers powering v3.2.0.
