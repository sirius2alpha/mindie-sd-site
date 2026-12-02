---
slug: scaling-video-dits-8x-ascend-npus
title: "Scaling Video Generation to 8× Ascend NPUs: USP Comm Quantization, FA_Power_Cap & Dynamic EPLB"
titleZh: "8 卡昇腾视频生成扩展实践：USP 通信量化、FA_Power_Cap 功耗治理与动态专家负载均衡"
date: "2026-09-12"
author: "MindIE SD Distributed Systems Team"
authorRole: "USP Parallelism · FA_Power_Cap · DyEPLB"
authorInitials: "MD"
sourceDoc: "Compiled from usp.md, fa_power_cap.md & DyEPLB.md"
category: "Distributed"
tags: [USP, Parallelism, FA_Power_Cap, Dynamic EPLB, Wan2.1, MoE]
readTime: "9 min read"
metricBadge: "7.34× MULTI-NPU SCALING"
featured: false
coverImage: "./assets/fa_power_cap_en.png"
summary: "How MindIE SD scales Wan2.1 from 860.2s down to 76.4s on 8× Atlas 800I A2: hybrid CFG×Ulysses topology selection, exposed-boundary FP8/MXFP8 comm quantization in usp_attention, thermal throttling relief via FA_Power_Cap, and async Dynamic EPLB for DiT-MoE."
summaryZh: "详解 Wan2.1 在 8× Atlas 800I A2 上实现 860.2s → 76.4s 的分布式工程秘诀：CFG×Ulysses 混合并行、usp_attention 边界量化与双流掩盖、FA_Power_Cap 缓解长视频 TDP 降频，以及面向 DiT-MoE 的异步动态专家负载均衡。"
---

## Why Naive Tensor Parallelism Hits a Wall on Video DiTs

On single-card **Atlas 800I A2 (64GB)**, generating a 50-step `832×480` Wan2.1-T2V-14B video takes **860.2s** at baseline. Scaling across 8 NPUs is essential for interactive serving—yet naive 8-way Tensor Parallelism (`TP=8`) only reaches **141.5s (3.96× multi-card scaling)** because every Linear layer incurs synchronous AllReduce overhead across tiny hidden dimensions.

Switch to **CFG=2 × Ulysses=4 Sequence Parallelism** combined with MindIE SD's operator optimization, AttentionCache, and RainFusion sparse FA, and latency plummets to **76.4s**—a **7.34× multi-NPU scaling efficiency** (and **11.26×** combined leap over the single-card baseline):

| Strategy (8× Atlas 800I A2, 50 steps) | 50-Step E2E Latency | Multi-NPU Scaling | Combined vs. 1× Base |
| :--- | :--- | :--- | :--- |
| `TP=8, VAE` | `141.5s` | `3.96×` | `6.08×` |
| `CFG=2, TP=4, VAE` | `102.9s` | `5.45×` | `8.36×` |
| `Ulysses=8, VAE` | `78.1s` | `7.18×` | `11.01×` |
| **`CFG=2, Ulysses=4, VAE` ★** | **`76.4s`** | **`7.34×`** | **`11.26×`** |

## 1. `usp_attention`: Dual-Stream Overlap + Exposed-Boundary Comm Quantization

In MindIE SD v3.2.0, `mindiesd.layers.usp.usp_attention` packages Ulysses All-to-All, 2D KV-AllGather, communication quantization, and FlashAttention into a single stateless interface with two key systems optimizations:

### Head-Chunked Dual-Stream Overlap
Instead of running a single monolithic `AlltoAll(Q,K,V) → FA → AlltoAll(Out)` where communication stalls compute, setting `overlap=True` partitions attention heads into pipeline chunks and coordinates a dedicated NPU communication stream with the compute stream via per-chunk events.

### Smart `exposed` Communication Quantization
Quantizing every collective saves bandwidth, but intermediate chunks are already hidden behind FlashAttention compute! MindIE SD introduces `comm_quant_scope="exposed"` (the default when `comm_dtype` is enabled):

- **First chunk's forward Q/K/V boundary** and **last chunk's reverse output boundary** (the only communications exposed on the critical path) are quantized to **FP8 E4M3** or **MXFP8** (payload + scale communicated separately, feeding directly into `quant_fa` without redundant dequant-requant roundtrips!).
- **Middle chunks stay full precision** because their communication latency is already overlapped by FA execution.

```python
from mindiesd.layers.usp import usp_attention

output = usp_attention(
    q, k, v,
    ulysses_group=ulysses_pg,
    kv_gather_group=kv_gather_pg,
    overlap=True,
    comm_dtype="fp8_e4m3",
    comm_tensors=("k", "v", "out"),
    comm_quant_scope="exposed",   # quantize critical-path boundaries only
    backend="quant_fa",           # zero-copy handoff into quantized FA
)
```

## 2. `FA_Power_Cap`: Beating Sustained TDP Thermal Throttling on Mega-Token Videos

When video duration and resolution climb into mega-token territory, FlashAttention consumes the overwhelming majority of execution time as unbroken, maximum-density Cube compute. On PCIe cards, sustained power draw can exceed board **TDP (Thermal Design Power)**, triggering the hardware **PMC (Power Management Controller)** to throttle clock frequencies down—making the entire network slower!

**`FA_Power_Cap`** counter-intuitively *improves end-to-end speed by giving the AI Core micro-breathers*:

![FA_Power_Cap Pipeline Architecture](./assets/fa_power_cap_en.png)

- **`--comm_type 1` (`insertcomm`)**: Splits attention across head chunks and interleaves `AlltoAll` communication between smaller FA kernels, breaking continuous peak-power spikes.
- **`--comm_type 2` (`blockattn`)**: Further splits each local Query sequence into 2 blocks against full K/V, widening inter-FA spacing to keep average power cleanly below TDP so the NPU maintains full boost clocks throughout long video generation.

## 3. Dynamic EPLB for Spatiotemporal DiT-MoE Imbalance

As visual generative models adopt **Mixture-of-Experts (MoE)** to scale capacity under fixed FLOPs, standard static Expert Parallelism (EP) breaks down twice over:

1. **Spatial locality** causes background or uniform patches to stampede a handful of hot experts.
2. **Denoising-step dynamics** shift which experts are hot between early layout steps and late fine-detail steps.

![Dynamic EPLB Workflow](./assets/dyeplb.png)

MindIE SD's **Dynamic EPLB (`mindiesd.eplb`)** runs an asynchronous scheduler process and background worker threads (`A2A`, `AG`, and bounded-migration `EX` modes) that continuously collect per-expert token loads via `ExpertLoadCollector` and dynamically rebalance redundant expert placements across EP ranks via `DynamicDispatcher`—minimizing straggler stalls without blocking the main denoising loop.

> **Engineering Takeaway**: True multi-NPU efficiency on video DiTs is never just one collective primitive—it is the interplay of **hybrid parallelism (`CFG × Ulysses`)**, **exposed-only comm quantization**, **thermal clock stability (`FA_Power_Cap`)**, and **asynchronous MoE load balancing (`DyEPLB`)**.
