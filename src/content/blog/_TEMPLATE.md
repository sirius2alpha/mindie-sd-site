---
# Copy this file to `<your-kebab-slug>.md` (remove the leading underscore `_` so it publishes).
# Keep images under `public/assets/` (<= 2 MB recommended; host large MP4 videos via GitHub Releases).
slug: your-post-slug
title: "Concise Technical Title in English"
titleZh: "简明务实的中文技术标题"
date: "2026-12-01"
author: "Author Name(s) or Team"
authorRole: "MindIE SD Engineering · Module / Paper Affiliation"
authorInitials: "AN"
sourceDoc: "MindIE SD v3.3.0 / arXiv:XXXX.XXXXX"
# Allowed categories: Release | Quantization | Sparse Attention | Compiler | Distributed | Agent-Native | Case Study | Engineering
category: "Engineering"
tags: [Ascend, MindIE-SD, Keyword]
readTime: "6 min read"
metricBadge: "KEY METRIC"
# Keep at most ONE post with featured: true across the whole blog directory
featured: false
# Optional cover image (must exist under public/assets/)
# coverImage: "./assets/architecture_en.png"
summary: "One- or two-sentence technical abstract for English cards and RSS feed."
summaryZh: "一到两句务实的技术摘要，用于中文卡片展示。"
---

## 1. Background & Problem Statement

Describe the concrete hardware, model, or numerical problem you solved.

## 2. Core Design / Method

Explain the algorithm, operator, or graph transformation. Use crisp tables, code blocks, and Unicode/code math (avoid raw `$$` LaTeX blocks).

```python
from mindiesd import quant_attention

out = quant_attention(q, k, v, precision="mxfp4", layout="BNSD")
```

## 3. Verified Results

Report reproducible measurements with explicit hardware, resolution, step count, and baseline configuration:

| Configuration | Hardware | Latency | Speedup |
| :--- | :--- | :--- | :--- |
| Baseline | Atlas 800I A2 | `—` | `1.00×` |
| MindIE SD | Atlas 800I A2 | `—` | `—` |

> Note: Always cite verified, publicly releasable numbers only.
