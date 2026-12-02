---
slug: mxattention-data-free-mxfp4
title: "MXAttention: Why Qmax = 7.25 and Pre-Normalization Quantization Unlock Data-Free MXFP4 Attention"
titleZh: "MXAttention 深度解读：闭式最优缩放 Qmax=7.25 与预归一化量化如何实现免校准 MXFP4 注意力"
date: "2026-09-23"
author: "Jianlin Yu, Jing Lin, Linghui Kong et al."
authorRole: "Huawei Technologies · MXAttention Paper Digest"
authorInitials: "JY"
sourceDoc: "arXiv:2607.24377"
category: "Quantization"
tags: [MXFP4, MXAttention, Quantization, ICLR, Ascend 950]
readTime: "8 min read"
metricBadge: "≥95% VBENCH GAP CLOSED"
featured: false
summary: "Vanilla OCP MXFP4 breaks video diffusion attention through two subtle numerical failure modes. Here is how Universal Optimal Scaling (Qmax = 7.25) and Pre-Normalization Quantization (PNQ) recover FP16-level quality with zero calibration data."
summaryZh: "剖析标准 OCP MXFP4 在视频扩散注意力中失效的两大数值根因，详解通用最优缩放闭式解 Qmax = 7.25 与预归一化量化（PNQ）如何免校准恢复 FP16 级画质。"
---

## The Promise—and Numerical Trap—of MXFP4 Attention

In high-resolution video Diffusion Transformers (such as **Wan2.2** and **HunyuanVideo**), self-attention dominates end-to-end inference latency due to quadratic *O(N²)* scaling over spatiotemporal tokens. **Microscaling FP4 (MXFP4)**—combining 4-bit `E2M1` mantissa/exponent values with an 8-bit power-of-two shared block exponent (`E8M0`, block size 32)—offers native hardware acceleration on next-generation silicon like **Ascend 950PR & 950DT**.

Yet directly plugging standard OCP MXFP4 quantization into FlashAttention causes visible artifacts and sharp drops in VBench Imaging Quality. In **[MXAttention (arXiv:2607.24377)](https://arxiv.org/abs/2607.24377)**, our team traced this degradation to **two exact numerical failure modes** inside the quantization and softmax loop.

## Failure Mode 1: Power-of-Two Clipping vs. Underflow

In standard OCP MXFP4, a 32-element block `x` shares a power-of-two exponent `s = 2^e`, mapping values into the discrete `E2M1` codebook `±{0, 0.5, 1, 1.5, 2, 3, 4, 6}` (maximum representable magnitude `6.0`).

Because `s` is restricted to **powers of two**, the shared exponent jumps discretely by a factor of `2×`:

- **Floor / Under-scaling (aggressive clipping)**: choosing the smaller exponent clips outlier magnitudes tightly, creating severe tail distortion.
- **Ceil / Over-scaling (underflow waste)**: rounding the exponent up to strictly avoid clipping pushes the block's maximum well below `6.0` (sometimes as low as `3.01`), wasting the top quantization bins and starving small entries into zero underflow.

### Universal Optimal Scaling (UOS): The Closed-Form `Qmax = 7.25`

Rather than running costly per-layer calibration or QAT to search scaling thresholds, **Universal Optimal Scaling (UOS)** exploits the **scale-periodic structure** induced by power-of-two microscaling. Minimizing the global MXFP4 quantization-error objective across the periodic interval yields a **closed-form, distribution-independent scaling boundary**:

```text
Universal Optimal Scaling Boundary (MXFP4 E2M1 + E8M0):

    Q_max* = 7.25     (used with ceil shared exponent / CX quantMode=3)
```

Instead of dividing the block max by the literal E2M1 ceiling `6.0`, scaling against `Q_max = 7.25` balances the expected clipping error on values between `6.0` and `7.25` against the huge quantization step penalty of bumping the entire 32-element block up to the next power-of-two exponent. Because the optimum is closed-form and distribution-independent, it requires **zero calibration dataset, zero offline search, and zero fine-tuning**.

## Failure Mode 2: Softmax Row-Sum Drift

The second failure mode hides inside the attention probability matrix `P = softmax(QKᵀ / √d)`.

In standard quantized FlashAttention, the normalized probabilities `Pᵢⱼ = exp(Sᵢⱼ − mᵢ) / ℓᵢ` are quantized **after** dividing by the row sum `ℓᵢ = Σⱼ exp(Sᵢⱼ − mᵢ)`. At 4-bit precision (`E2M1`), rounding small probabilities introduces systematic bias, so the quantized weights **no longer sum to 1**:

```text
Vanilla Post-Normalization Quantization:
    sum_j Q_MXFP4( exp(S_ij - m_i) / l_i ) != 1.0
    --> Accumulates systematic brightness / contrast & temporal drift in O = P @ V
```

### Pre-Normalization Quantization (PNQ)

**Pre-Normalization Quantization (PNQ)** reverses the order inside the online FlashAttention loop:

1. Compute unnormalized exponentials `P̃ᵢⱼ = exp(Sᵢⱼ − mᵢ)`.
2. Quantize `P̃` directly to MXFP4: `P̂ᵢⱼ = Q_MXFP4(P̃ᵢⱼ)`.
3. Accumulate the **row sum over the quantized exponentials**: `ℓ̂ᵢ = Σⱼ P̂ᵢⱼ`.
4. Perform the final normalization division by `ℓ̂ᵢ` on the accumulated output `Ôᵢ = (P̂ V̂)ᵢ / ℓ̂ᵢ`.

Because the denominator `ℓ̂ᵢ` is computed from the exact quantized weights `P̂ᵢⱼ` that participate in the GEMM with `V`, the induced effective attention weights `P̂ᵢⱼ / ℓ̂ᵢ` are **mathematically guaranteed to sum to 1.0 on every row**, completely eliminating row-sum error accumulation at negligible overhead.

## Empirical Validation on Video DiTs

Across **Wan2.2** and **HunyuanVideo** evaluated on VBench (zero calibration, zero QAT):

| Metric / Property | Vanilla OCP MXFP4 | MXAttention (UOS + PNQ) |
| :--- | :--- | :--- |
| Calibration Data Required | None | **None (100% Data-Free)** |
| Scaling Boundary | Fixed `6.0` | **Closed-form `Q_max = 7.25`** |
| Softmax Weight Conservation | Broken (`Σ P̂ ≠ 1`) | **Exact (`Σ P̂ / l̂ = 1.0`)** |
| VBench Imaging Quality Gap vs. FP16 | Baseline degradation | **Closes ≥ 95% of gap** |
| Max Absolute VBench Degradation | Visible artifacts | **< 0.01 across all reported metrics** |

## Production Usage in MindIE SD v3.2.0

MXAttention is shipped natively in MindIE SD v3.2.0 through both the functional `quant_attention` API and the block-sparse `rf_v3` (`aclnnBlockSparseAttentionV3`) kernel path on Ascend 950PR/950DT:

```python
from mindiesd import quant_attention, sparse_attention

# 1. Dense MXFP4 Attention
out = quant_attention(q, k, v, precision="mxfp4", layout="BNSD")

# 2. Composing MXFP4 + 80% RainFusion Block Sparsity (rf_v3)
out_sparse = sparse_attention(
    q, k, v,
    head_num=40,
    input_layout="BNSD",
    sparse_type="rf_v3",
    sparsity=0.8,
    precision="mxfp4",
    mxfp4_dst_type_max=7.25,  # UOS closed-form CX boundary (quantMode=3)
    latent_shape_q=[t, h, w],
    latent_shape_k=[t, h, w],
)
```

> **Tip for Linear Layers**: The same `Ceil_X` (`7.25` divisor) and `Four-Over-Six` (`quant_four_over_six_a5`) scaling principles also power MindIE SD's `W4A4_MXFP4_DYNAMIC` and `W4A4_MXFP4_FOUROVERSIX_DYNAMIC` linear paths, paired cleanly with `TimestepManager` for early-step `W4A8` protection.
