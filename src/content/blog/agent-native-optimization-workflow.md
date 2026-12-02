---
slug: agent-native-optimization-workflow
title: "Inside .agents/: How 24 Composable Skills Automate End-to-End Diffusion Optimization on Ascend"
titleZh: "揭秘 MindIE SD .agents/ 体系：24 项三层 Agent 技能如何实现昇腾模型全自动闭环优化"
date: "2026-09-28"
author: "MindIE SD Agent & Perf Team"
authorRole: "L1/L2/L3 Skills · perf-gate · accuracy-gate"
authorInitials: "MA"
sourceDoc: "Compiled from .agents/README.md"
category: "Agent-Native"
tags: [Agent-Native, Profiling, perf-gate, accuracy-gate, vLLM-Omni]
readTime: "7 min read"
metricBadge: "24 SKILLS · 3 LAYERS"
featured: false
coverImage: "./assets/dit_cache.png"
summary: "Why we codified our entire NPU optimization playbook into a 3-layer L1/L2/L3 skill architecture with deterministic stage gates, multi-agent card-group fan-out, same-window A/B drift control, and 3-tier accuracy certification."
summaryZh: "深入剖析 MindIE SD 仓内原生 24 项三层 AI Agent 技能架构：为什么靠瓶颈标签分发、如何避免共享机器性能测量幻觉，以及如何用 perf-gate 与 accuracy-gate 守住自动化优化的科学底线。"
---

## The Real Bottleneck Isn't Missing Techniques—It's Composition Discipline

Look across modern multimodal inference stacks and you will find dozens of potent techniques: kernel fusion, ACLGraph, Ulysses/CP parallelism, RainFusion sparsity, MXFP4/FP8 quantization, DiTCache, VAE sharding, and host-side async delivery.

Yet whenever a brand-new 30B+ video model drops (like **MiniMax-H3** or **Qwen-Image-2.1**), engineers still spend weeks repeating the same fragile cycle:
- Measuring noisy single-run numbers on shared NPU servers and chasing phantom speedups.
- Enabling a compiler pass or parallelism flag that logs `"enabled"` while silently falling back or producing stale outputs.
- Stacking incompatible lossy optimizations along the same architectural seam without knowing where quality collapsed.

To solve this systematically—in the same spirit as agent-native inference synthesis—MindIE SD embeds an open, CI-linted **24-skill Agent architecture** directly inside `.agents/`.

## Three-Layer Architecture: L1 · L2 · L3

Instead of one monolithic prompt that mixes workflow rules with low-level kernel trivia, `.agents/` enforces strict separation of concerns:

```text
L1 Orchestration (2):   model-auto-optimization  |  dev-workflow
                        Owns stage order, run-state, stage_gate.py & report contracts
        │
        ▼  produces stage budget + bottleneck labels
L2 Domain Router (1):   performance-optimization
                        Pure dispatcher: routes by measured bottleneck label (≥10% rule)
        │
        ▼
L3 Capabilities (21):
  ├── Optimization Modules (4): dit-perf-opt · dit-parallel-opt · vae-opt · host-opt
  ├── Supply & Dev (7):         pattern-dev · operator-dev · aclgraph-dev · quantization-dev
  │                             framework-integration · fusion-scope-analyze · dummy-run
  ├── Profiling & Bench (3):    profiling-collect · profiling-analyze · benchmark-dev
  ├── Certification Gates (2):  perf-gate · accuracy-gate
  └── Infra & Governance (5):   env-install · remote-access · code-standards · markdown-lint · governance
```

## Two Non-Negotiable Scientific Gates

Automation without rigorous gates produces faster wrong answers. Every agent run in MindIE SD is governed by two mandatory L3 standards:

### 1. `perf-gate`: Same-Window A/B & Noise-Floor Discipline
Shared multi-tenant NPU hosts experience thermal, PCIe, and neighbor-job drift across hours. Therefore `perf-gate` enforces a strict split between **Exploratory Mode** (fast few-step sweeps explicitly tagged `[探索]` and forbidden from entering summary tables) and **Certification Mode**:
- **Same-Window A/B (and A/B/A drift check)** is the sole authority—cross-window absolute latencies are never compared directly.
- Results inside the measured noise floor cannot be claimed as wins.
- Every report row must trace back through an unbroken pointer chain: `Summary Row → Receipt → Evidence → Lease → Baseline Manifest`.

### 2. `accuracy-gate`: Three-Tier Equivalence & Silent-Failure Localization
Whenever a rewrite claims to be lossless (operator replacement, fusion, VAE frame sharding, copy elimination, or graph capture), `accuracy-gate` requires progressive certification:

| Tier | Check | What It Catches |
| :--- | :--- | :--- |
| **L1 · Bitwise** | Same-config rerun exact match | Non-deterministic atomics, race conditions, buffer aliasing |
| **L2 · Numerical + Artifact MD5** | Cross-config tensor tolerance & identical output MD5 | Broadcast/index bugs, phase drift in RoPE, silent CFG zeroing |
| **L3 · Quality Gate (`evals/`)** | Quantitative VBench/PSNR/SSIM + side-by-side visual rubric | Off-identity drift, temporal flicker, sparse/quant artifacts |

## Multi-Agent Fan-Out by Execution Unit (`Feature × Card Group`)

Rather than spawning chaotic overlapping agents that fight over the same files or NPU cards, MindIE SD's orchestrator fans out along two crisp axes:
1. **Work Nature**: Pure kernel dev, framework integration, enablement, and verification use distinct validation criteria—so heterogeneous tasks split cleanly across roles (`orchestrator`, `developer`, `analyst`, `deployer`).
2. **Resource Lease Isolation**: Parallel optimization branches execute over disjoint **NPU card groups** and communicate exclusively via **file pointers** (dispatch tickets, receipts, and handoff sheets), making multi-session overnight optimization fully resumable and auditable.

![DiT Cross-Step Cache & Seam Optimization](./assets/dit_cache.png)

## Built Directly Into the Repository

Every skill in `.agents/skills/` carries its own `SKILL.md`, technical `references/`, executable `scripts/` (such as `analyze_trace.py`, `compare_traces.py`, and `fewstep_multirank_probe.py`), and `evals/evals.json`, continuously checked by `.agents/scripts/kb_lint.py` in CI.

Whether you optimize MindIE SD by hand or with an AI coding agent, the same engineering rigor is one file read away.
