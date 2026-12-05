import { RELEASE_CONFIG } from './releaseConfig';

export type Lang = 'en' | 'zh';

export interface BiText {
  en: string;
  zh: string;
}

export const t = (text: BiText, lang: Lang) => text[lang];

export const REPO_LINKS = {
  gitcode: 'https://gitcode.com/Ascend/MindIE-SD',
  docsZh: 'https://mindie-sd.readthedocs.io/en/latest/zh/',
  docsEn: 'https://mindie-sd.readthedocs.io/en/latest/en/',
  pypi: 'https://pypi.org/project/mindiesd/',
  modelers: 'https://modelers.cn/models?name=MindIE&page=1&size=16',
  vllmOmni: 'https://github.com/vllm-project/vllm-omni',
  cacheDit: 'https://github.com/vipshop/cache-dit',
  lightx2v: 'https://github.com/ModelTC/lightx2v',
  sigMeeting: 'https://meeting.ascend.osinfra.cn/?sig=sig-MindIE-SD',
  mxAttentionArxiv: 'https://arxiv.org/abs/2607.24377',
  rotateAttentionArxiv: 'https://arxiv.org/abs/2607.02584',
  rainFusionPdf: 'https://gitcode.com/Ascend/MindIE-SD/blob/dev/docs/tech_report/RainFusion2.0.pdf',
};

export interface HeroKpi {
  value: string;
  accent?: boolean;
  label: BiText;
}

export const HERO_KPIS: HeroKpi[] = [
  {
    value: '11.26×',
    accent: true,
    label: {
      en: 'Combined E2E speedup on Wan2.1 (860.2s → 76.4s, 8× A2)',
      zh: 'Wan2.1 端到端综合加速（860.2s → 76.4s，8× A2）',
    },
  },
  {
    value: 'Qmax = 7.25',
    label: {
      en: 'Data-free MXFP4 optimal scaling · ≥95% VBench gap closed',
      zh: '免校准 MXFP4 最优缩放 · 弥合 ≥95% VBench 差距',
    },
  },
  {
    value: '80% Sparsity',
    label: {
      en: 'RainFusion 2.0 & rf_v3 · 1.5–1.8× lossless video E2E gain',
      zh: 'RainFusion 2.0 / rf_v3 · 1.5–1.8× 近无损视频加速',
    },
  },
  {
    value: '2.2× Kernel',
    label: {
      en: 'RotateAttention (ECCV 2026) · 1.68× E2E INT4 3D-RoPE FA',
      zh: 'RotateAttention (ECCV 2026) · 1.68× INT4 端到端加速',
    },
  },
  {
    value: '31+ · 24',
    label: {
      en: 'Generative models & 24 L1/L2/L3 agent optimization skills',
      zh: '覆盖 31+ 主流生成模型与 24 项三层 Agent 自动优化技能',
    },
  },
];

export interface CapabilityCard {
  tag: BiText;
  title: BiText;
  desc: BiText;
  chips: string[];
  blogSlug?: string;
}

export const CAPABILITIES: CapabilityCard[] = [
  {
    tag: { en: '01 · LOW-BIT QUANTIZATION', zh: '01 · 极低比特量化' },
    title: {
      en: 'MXFP4, MXFP8, INT4 & Adaptive 4/6 Scaling',
      zh: 'MXFP4 / MXFP8 / INT4 与 4/6 自适应量化',
    },
    desc: {
      en: 'Unified quantize() & quant_attention APIs covering W8A16/W4A16, W8A8/MXFP8, W4A4 MXFP4, Four-Over-Six (quant_four_over_six_a5), MXAttention PNQ, RotateAttention, and per-timestep W4A8 fallback.',
      zh: '统一 quantize() 与 quant_attention 接口，覆盖 W8A16/W4A16、W8A8/MXFP8、W4A4 MXFP4、Four-Over-Six 自适应量化、MXAttention PNQ 与时间步回退。',
    },
    chips: ['quant_attention', 'MXFP4 E2M1', 'Qmax=7.25', 'TimestepManager'],
    blogSlug: 'mxattention-data-free-mxfp4',
  },
  {
    tag: { en: '02 · BLOCK-SPARSE ATTENTION', zh: '02 · 硬件亲和块稀疏注意力' },
    title: {
      en: 'RainFusion 2.0, rf_v3 & EagleQBSA Mixed Precision',
      zh: 'RainFusion 2.0、rf_v3 与 EagleQBSA 混合精度稀疏',
    },
    desc: {
      en: 'Online block-representative prediction with [t, h, w] spatiotemporal permutation and first-frame sink protection. Scales cleanly to 80% sparsity with BF16, INT8+FP8 mix, FP8, and MXFP4 BSA kernels.',
      zh: '块代表 Token 在线预测 + [t,h,w] 空时重排 + 首帧 Sink 保护，支持 80% 稀疏率无损生成及 BF16 / INT8+FP8 混合 / FP8 / MXFP4 四档 BSA 内核。',
    },
    chips: ['sparse_attention', 'rf_v2 / rf_v3', 'EagleQBSA', 'video_spans'],
    blogSlug: 'rotateattention-rainfusion-video-dits',
  },
  {
    tag: { en: '03 · COMPILER & ACLGRAPH', zh: '03 · 编译融合与分段图下发' },
    title: {
      en: 'MindieSDBackend, Pattern Fusion & Breakable Graph',
      zh: 'MindieSDBackend 自动融合与 Breakable Graph 分段捕获',
    },
    desc: {
      en: 'PyTorch torch.compile backend combining 13+ fusion patterns (RMSNorm/RoPE, AdaLN, SwiGLU, residual gate, GELU-quant) with static NPUGraph capture, breakpoint splitting, pool isolation, and safe CFG output cloning.',
      zh: '基于 torch.compile 融合 RMSNorm/RoPE、AdaLN、SwiGLU、残差门控与 GELU-Quant 链，并结合 Breakable Graph 分段捕获与多图内存池安全隔离。',
    },
    chips: ['MindieSDBackend', 'npugraph_ex', 'Breakable Graph', '13+ Patterns'],
    blogSlug: 'taming-aclgraph-breakable-graphs',
  },
  {
    tag: { en: '04 · DISTRIBUTED & THERMAL', zh: '04 · 分布式并行与功耗治理' },
    title: {
      en: 'USP Dual-Stream Overlap, FA_Power_Cap & DyEPLB',
      zh: 'USP 双流通算掩盖、FA_Power_Cap 与动态 MoE 负载均衡',
    },
    desc: {
      en: 'Single-call usp_attention combining Ulysses, KV-AllGather, exposed-boundary FP8/MXFP8 comm quantization, and head-chunked dual-stream overlap—paired with FA_Power_Cap TDP relief and async Dynamic EPLB.',
      zh: '单接口 usp_attention 融合 Ulysses、KV-AllGather 与边界 FP8/MXFP8 通信量化；叠加 FA_Power_Cap 缓解长视频 TDP 降频与异步 DyEPLB。',
    },
    chips: ['usp_attention', 'FA_Power_Cap', 'Dynamic EPLB', 'fused_moe'],
    blogSlug: 'scaling-video-dits-8x-ascend-npus',
  },
  {
    tag: { en: '05 · CROSS-STEP CACHING', zh: '05 · 跨步特征复用（以存代算）' },
    title: {
      en: 'DiTCache, AttentionCache & MSE-Guided Schedules',
      zh: 'DiTCache / AttentionCache 与 MSE 自动搜索调度',
    },
    desc: {
      en: 'Exploits adjacent denoising step similarity at DiT-block or Attention granularity via CacheAgent/CacheConfig. Delivers up to 1.66× single-card E2E speedup on Wan2.1 while remaining composable with Cache-DiT.',
      zh: '基于相邻去噪步的隐空间自相似性，提供 Block/Attention 双粒度复用，Wan2.1 单卡最高提速 1.66×，并无缝兼容 Cache-DiT 生态。',
    },
    chips: ['CacheAgent', 'DiTCache', 'AttentionCache', '1.66× Single-Card'],
    blogSlug: 'mindie-sd-3-2-full-stack-ascend',
  },
  {
    tag: { en: '06 · AGENT-NATIVE AUTO-OPT', zh: '06 · Agent-Native 自动优化体系' },
    title: {
      en: '24-Skill L1/L2/L3 Closed-Loop Optimization System',
      zh: '三层 24 技能闭环自动优化与双门禁验收',
    },
    desc: {
      en: 'Ships a repository-native 3-layer agent architecture (.agents/) orchestrating S0→S6 profiling, bottleneck tagging, parallel multi-agent fan-out, same-window A/B perf-gate, and 3-tier accuracy-gate verification.',
      zh: '仓内原生内置 L1 编排 / L2 流程 / L3 能力 24 项 Agent Skills，自动化驱动采集剖析、瓶颈分发、同窗 A/B 性能门禁与三级精度验收。',
    },
    chips: ['model-auto-opt', 'stage_gate', 'perf-gate', 'accuracy-gate'],
    blogSlug: 'mindie-sd-3-2-full-stack-ascend',
  },
];

export interface BenchmarkEntry {
  id: string;
  label: BiText;
  cards: string;
  strategy: string;
  latencySec: number;
  speedupVsBase: number;
  speedupMultiCard?: number;
  highlight?: 'best' | 'highlight' | 'base';
}

// Verified verbatim from docs/zh/quick_start.md (Wan2.1-T2V-14B, Atlas 800I A2 64GB, 832x480, 50 steps)
export const WAN_MULTI_NPU_BENCHMARKS: BenchmarkEntry[] = [
  {
    id: 'base-1',
    label: { en: '1× A2 · Baseline (Dense FA)', zh: '1× A2 · 基线（Dense FA）' },
    cards: '1 NPU',
    strategy: 'Baseline',
    latencySec: 860.2,
    speedupVsBase: 1.0,
    highlight: 'base',
  },
  {
    id: '2-vae',
    label: { en: '2× A2 · VAE Parallel', zh: '2× A2 · VAE 并行' },
    cards: '2 NPU',
    strategy: 'VAE + Op + Cache + Sparse',
    latencySec: 548.8,
    speedupVsBase: 1.57,
    speedupMultiCard: 1.02,
  },
  {
    id: '2-tp',
    label: { en: '2× A2 · TP=2', zh: '2× A2 · TP=2' },
    cards: '2 NPU',
    strategy: 'TP=2 + Op + Cache + Sparse',
    latencySec: 502.8,
    speedupVsBase: 1.71,
    speedupMultiCard: 1.12,
  },
  {
    id: '2-cfg',
    label: { en: '2× A2 · CFG=2', zh: '2× A2 · CFG=2' },
    cards: '2 NPU',
    strategy: 'CFG=2 + Op + Cache + Sparse',
    latencySec: 332.6,
    speedupVsBase: 2.59,
    speedupMultiCard: 1.69,
  },
  {
    id: '2-ulysses',
    label: { en: '2× A2 · Ulysses=2 ★', zh: '2× A2 · Ulysses=2 ★' },
    cards: '2 NPU',
    strategy: 'Ulysses=2 + Op + Cache + Sparse',
    latencySec: 327.6,
    speedupVsBase: 2.63,
    speedupMultiCard: 1.71,
    highlight: 'highlight',
  },
  {
    id: '4-tp',
    label: { en: '4× A2 · TP=4, VAE', zh: '4× A2 · TP=4, VAE' },
    cards: '4 NPU',
    strategy: 'TP=4 + VAE',
    latencySec: 204.0,
    speedupVsBase: 4.22,
    speedupMultiCard: 2.75,
  },
  {
    id: '4-cfg-tp',
    label: { en: '4× A2 · CFG=2, TP=2, VAE', zh: '4× A2 · CFG=2, TP=2, VAE' },
    cards: '4 NPU',
    strategy: 'CFG=2 + TP=2 + VAE',
    latencySec: 175.8,
    speedupVsBase: 4.89,
    speedupMultiCard: 3.19,
  },
  {
    id: '4-ulysses',
    label: { en: '4× A2 · Ulysses=4, VAE', zh: '4× A2 · Ulysses=4, VAE' },
    cards: '4 NPU',
    strategy: 'Ulysses=4 + VAE',
    latencySec: 151.1,
    speedupVsBase: 5.69,
    speedupMultiCard: 3.71,
  },
  {
    id: '4-cfg-ulysses',
    label: { en: '4× A2 · CFG=2, Ulysses=2 ★', zh: '4× A2 · CFG=2, Ulysses=2 ★' },
    cards: '4 NPU',
    strategy: 'CFG=2 + Ulysses=2 + VAE',
    latencySec: 147.9,
    speedupVsBase: 5.82,
    speedupMultiCard: 3.79,
    highlight: 'highlight',
  },
  {
    id: '8-tp',
    label: { en: '8× A2 · TP=8, VAE', zh: '8× A2 · TP=8, VAE' },
    cards: '8 NPU',
    strategy: 'TP=8 + VAE',
    latencySec: 141.5,
    speedupVsBase: 6.08,
    speedupMultiCard: 3.96,
  },
  {
    id: '8-cfg-tp',
    label: { en: '8× A2 · CFG=2, TP=4, VAE', zh: '8× A2 · CFG=2, TP=4, VAE' },
    cards: '8 NPU',
    strategy: 'CFG=2 + TP=4 + VAE',
    latencySec: 102.9,
    speedupVsBase: 8.36,
    speedupMultiCard: 5.45,
  },
  {
    id: '8-ulysses',
    label: { en: '8× A2 · Ulysses=8, VAE', zh: '8× A2 · Ulysses=8, VAE' },
    cards: '8 NPU',
    strategy: 'Ulysses=8 + VAE',
    latencySec: 78.1,
    speedupVsBase: 11.01,
    speedupMultiCard: 7.18,
    highlight: 'highlight',
  },
  {
    id: '8-cfg-ulysses',
    label: { en: '8× A2 · CFG=2, Ulysses=4 ★', zh: '8× A2 · CFG=2, Ulysses=4 ★' },
    cards: '8 NPU',
    strategy: 'CFG=2 + Ulysses=4 + VAE + Sparse + Cache',
    latencySec: 76.4,
    speedupVsBase: 11.26,
    speedupMultiCard: 7.34,
    highlight: 'best',
  },
];

export const WAN_CACHE_DEMOS = [
  {
    id: 'base',
    gif: './assets/wan_base.gif',
    tier: 'BASELINE · DENSE FA',
    latency: '860.2s',
    speedup: '1.00×',
    note: { en: 'Single-card Atlas 800I A2 (50 steps)', zh: '单卡 Atlas 800I A2（50 步基线）' },
    featured: false,
  },
  {
    id: 'cache16',
    gif: './assets/wan_cache_1_6.gif',
    tier: 'ATTENTIONCACHE · 1.6',
    latency: '631.7s',
    speedup: '1.36×',
    note: { en: 'Conservative reuse · Zero visible drift', zh: '保守复用档位 · 画质零感知变化' },
    featured: false,
  },
  {
    id: 'cache20',
    gif: './assets/wan_cache_2_0.gif',
    tier: 'ATTENTIONCACHE · 2.0',
    latency: '541.8s',
    speedup: '1.59×',
    note: { en: 'Balanced cross-step feature reuse', zh: '均衡跨步特征复用档位' },
    featured: false,
  },
  {
    id: 'cache24',
    gif: './assets/wan_cache_2_4.gif',
    tier: 'ATTENTIONCACHE · 2.4',
    latency: '516.9s',
    speedup: '1.66×',
    note: { en: 'Best single-card E2E latency (-39.9%)', zh: '单卡最优端到端时延（耗时降 39.9%）' },
    featured: true,
  },
];

export interface AgentStage {
  code: string;
  title: BiText;
  skills: string;
  desc: BiText;
}

export const AGENT_STAGES: AgentStage[] = [
  {
    code: 'S0 · PREP',
    title: { en: 'Env & DummyRun', zh: '环境准备与快验' },
    skills: 'env-install · dummy-run',
    desc: {
      en: 'Container stack provisioning, ModelScope weight verification, stage accounting & bottleneck labeling.',
      zh: '容器全栈部署、权重核验、阶段耗时账与瓶颈标签生成。',
    },
  },
  {
    code: 'S1 · FUSION',
    title: { en: 'DiT Kernel & Graph', zh: 'DiT 融合与图优化' },
    skills: 'profiling · pattern-dev · aclgraph',
    desc: {
      en: '5-layer trace analysis, fusion-scope bandwidth gating, Inductor pattern matching & ACLGraph capture.',
      zh: '5 层 profiling 分析、融合带宽门控、Pattern 融合与图捕获。',
    },
  },
  {
    code: 'S3 · PARALLEL',
    title: { en: 'USP / CP / Overlap', zh: '多卡并行与掩盖' },
    skills: 'dit-parallel-opt · usp',
    desc: {
      en: 'Topology-aware Ulysses vs AllGather-KV selection, dual-stream overlap & few-step DiT-only validation.',
      zh: '拓扑分域并行选型、双流掩盖上限核算与少步多 rank 验证。',
    },
  },
  {
    code: 'S4 · LOSSY',
    title: { en: 'Quant × Sparse × Cache', zh: '量化/稀疏/缓存叠加' },
    skills: 'dit-perf-opt · quantization-dev',
    desc: {
      en: 'Seam-aware frontier search across MXFP4/FP8/INT8, RainFusion sparsity, and DiT/Attention caching.',
      zh: '跨 seam 组合前沿搜索、时间步回退与位级量化契约对齐。',
    },
  },
  {
    code: 'S6 · NON-DIT',
    title: { en: 'VAE & Host Delivery', zh: 'VAE 与 Host 段优化' },
    skills: 'vae-opt · host-opt',
    desc: {
      en: 'Triggered when non-DiT ≥10%: latent-frame VAE sharding with state carry-over & async delivery.',
      zh: '非 DiT 占比 ≥10% 时自动触发：无损帧边界 VAE 分片与异步交付。',
    },
  },
  {
    code: 'GATE · CLOSE',
    title: { en: 'Perf & Accuracy Gates', zh: '双门禁验收收口' },
    skills: 'perf-gate · accuracy-gate',
    desc: {
      en: 'Same-window A/B drift-corrected benchmarks + 3-tier bitwise / numerical / visual quality certification.',
      zh: '同窗 A/B 漂移校正基准 + 逐位/数值/视觉三级质量门禁。',
    },
  },
];

export interface PaperEntry {
  id: string;
  venue: string;
  year: string;
  title: string;
  authors: string;
  metrics: string[];
  summary: BiText;
  arxivUrl?: string;
  pdfUrl?: string;
  blogSlug: string;
  bibtex: string;
}

export const PAPERS: PaperEntry[] = [
  {
    id: 'mxattention',
    venue: 'ICLR Submission · arXiv:2607.24377',
    year: '2026',
    title: 'MXAttention: Data-Free Optimal Scaling and Pre-Normalization Quantization for MXFP4 Attention',
    authors: 'Jianlin Yu, Jing Lin, Linghui Kong, Aiyue Chen, Weiyi Sun, Chenyu Zeng, Wangli Lan, Jinxi Li, et al. (Huawei Technologies)',
    metrics: ['Data-Free PTQ', 'Closed-Form Qmax = 7.25', '≥95% VBench Gap Closed', '<0.01 VBench Drop'],
    summary: {
      en: 'Solves the two numerical failure modes of MXFP4 attention—power-of-two clipping/underflow via Universal Optimal Scaling (Qmax = 7.25) and softmax row-sum drift via Pre-Normalization Quantization (PNQ)—achieving FP16-level video quality on Wan2.2 and HunyuanVideo without calibration or QAT.',
      zh: '攻克 MXFP4 注意力的两大数值瓶颈：通过通用最优缩放（闭式解 Qmax = 7.25）消除 2 的幂次截断/下溢矛盾，通过预归一化量化（PNQ）保证 Softmax 权重行和精确为 1，免校准实现与 FP16 持平的视频生成质量。',
    },
    arxivUrl: REPO_LINKS.mxAttentionArxiv,
    pdfUrl: 'https://gitcode.com/Ascend/MindIE-SD/blob/dev/docs/tech_report/MXAttention.pdf',
    blogSlug: 'mxattention-data-free-mxfp4',
    bibtex: `@misc{yu2026mxattentiondatafreeoptimalscaling,
      title={MXAttention: Data-Free Optimal Scaling and Pre-Normalization Quantization for MXFP4 Attention},
      author={Jianlin Yu and Jing Lin and Linghui Kong and Aiyue Chen and Weiyi Sun and Chenyu Zeng and Wangli Lan and Jinxi Li and Zhuo Zheng and Ziyang Yue and Danning Ke and Fei Yi and Tianchi Hu and Yuan Ding and Yiwu Yao and Junsong Wang},
      year={2026},
      eprint={2607.24377},
      archivePrefix={arXiv},
      primaryClass={cs.LG},
      url={https://arxiv.org/abs/2607.24377},
}`,
  },
  {
    id: 'rotateattention',
    venue: 'ECCV 2026 Accepted · arXiv:2607.02584',
    year: '2026',
    title: 'RotateAttention: RoPE-Aware Rotation and Range Rectification for INT4 Quantized Attention in Video Generation',
    authors: 'Yaofu Liu, Wanli Lan, Jinxi Li, Binhang Yuan, Harry Yang (HKUST & MindIE SD)',
    metrics: ['ECCV 2026', '2.2× Kernel Speedup', '1.68× E2E Speedup', 'INT4 3D-RoPE FA'],
    summary: {
      en: 'Introduces RoPE-aware mergeable rotations to suppress 3D-RoPE-induced Q/K outliers alongside range-optimized asymmetric quantization for non-negative softmax matrix P, unlocking 2.2× kernel acceleration and 1.68× end-to-end speedup.',
      zh: '针对 3D RoPE 诱发的 Q/K 离群分布提出可与 RoPE 融合的旋转矩阵，并针对非负注意力矩阵 P 提出满量程量化方案，实现最高 2.2× 算子加速与 1.68× 端到端提速。',
    },
    arxivUrl: REPO_LINKS.rotateAttentionArxiv,
    pdfUrl: 'https://gitcode.com/Ascend/MindIE-SD/blob/dev/docs/tech_report/RotateAttention.pdf',
    blogSlug: 'rotateattention-rainfusion-video-dits',
    bibtex: `@misc{liu2026rotateattentionropeawarerotationrange,
      title={RotateAttention: RoPE-Aware Rotation and Range Rectification for INT4 Quantized Attention in Video Generation},
      author={Yaofu Liu and Wanli Lan and Jinxi Li and Binhang Yuan and Harry Yang},
      year={2026},
      eprint={2607.02584},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2607.02584},
}`,
  },
  {
    id: 'rainfusion2',
    venue: 'Technical Report · Hardware-Efficient Sparse FA',
    year: '2025',
    title: 'RainFusion 2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention',
    authors: 'Aiyue Chen, Yaofu Liu, Junjian Huang, Guang Lian, Yiwu Yao, Wangli Lan, Jing Lin, Zhixin Ma, Tingting Zhou, Harry Yang',
    metrics: ['80% Sparsity', '1.5–1.8× E2E Speedup', '[t,h,w] Permutation', 'First-Frame Sink'],
    summary: {
      en: 'Online adaptive block-sparse attention combining block-mean representative mask prediction, 3D spatiotemporal token permutation, and first-frame sink protection—delivering 1.5–1.8× lossless speedup across NPUs, ASICs, and GPUs.',
      zh: '在线自适应块稀疏注意力方案，结合块均值代表 Token 掩码预测、[t,h,w] 三维空时重排与首帧 Sink 机制，在 80% 稀疏率下跨 NPU/ASIC/GPU 取得 1.5–1.8× 无损端到端加速。',
    },
    pdfUrl: REPO_LINKS.rainFusionPdf,
    blogSlug: 'rotateattention-rainfusion-video-dits',
    bibtex: `@misc{RainFusion2.0@2025,
      title={RainFusion2.0: Temporal-Spatial Awareness and Hardware-Efficient Block-wise Sparse Attention},
      author={Aiyue Chen and Yaofu Liu and Junjian Huang and Guang Lian and Yiwu Yao and Wangli Lan and Jing Lin and Zhixin Ma and Tingting Zhou and Harry Yang},
      year={2025},
      url={https://gitcode.com/Ascend/MindIE-SD/blob/dev/docs/tech_report/RainFusion2.0.pdf}
}`,
  },
];

export const NEWS_TIMELINE: { date: string; tag: string; text: BiText }[] = [
  {
    date: '2026.12',
    tag: 'PYPI · FLASHGEN',
    text: {
      en: 'MindIE SD v3.3.2 live on PyPI; MiniMax-H3 (33B) × FlashGen 4-step online LoRA runtime serving integrated via vLLM-Omni 0.28.0.',
      zh: 'MindIE SD v3.3.2 登陆 PyPI；同步支持基于 vLLM-Omni 0.28.0 的 MiniMax-H3 (33B) × FlashGen 4 步在线 LoRA 免合并推理。',
    },
  },
  {
    date: '2026.10',
    tag: 'RELEASE',
    text: {
      en: 'MindIE SD v3.2.0 released: quant_attention (FP8/MXFP8/MXFP4), EagleQBSA, Four-Over-Six A5, Eagle FFN, usp_attention, Breakable ACLGraph & mindie_bench.',
      zh: 'MindIE SD 3.2.0 正式发布：新增 quant_attention、EagleQBSA、Four-Over-Six 量化、FFN 融合、usp_attention、Breakable Graph 与 mindie_bench。',
    },
  },
  {
    date: '2026.09',
    tag: 'RESEARCH',
    text: {
      en: 'MXAttention paper submitted to ICLR (arXiv:2607.24377); Qwen-Image-2.1 & LightX2V MiniMax-H3 Ascend 950PR/950DT acceleration completed.',
      zh: 'MXAttention 论文投稿 ICLR（arXiv:2607.24377）；完成 Qwen-Image-2.1 及 LightX2V 框架 MiniMax-H3 在 950PR/950DT 上的加速适配。',
    },
  },
  {
    date: '2026.08',
    tag: 'MODEL',
    text: {
      en: 'Day-0 high-performance Ascend inference adaptation for 33B omnidirectional audio-video model MiniMax-H3 (T2VA / FL2VA / Ref2VA).',
      zh: '完成 33B 全模态音视频生成模型 MiniMax-H3（T2VA/FL2VA/Ref2VA）昇腾高性能推理适配与优化。',
    },
  },
  {
    date: '2026.07',
    tag: 'ECCV 2026',
    text: {
      en: 'RotateAttention accepted to ECCV 2026 — RoPE-aware rotation and range rectification for INT4 quantized video attention.',
      zh: 'RotateAttention 论文被顶会 ECCV 2026 正式录用。',
    },
  },
  {
    date: '2026.05',
    tag: 'ECOSYSTEM',
    text: {
      en: 'Cache-DiT completed native MindIE SD integration (PR #1004); multimodal MoE & Dynamic EPLB validated across flagship models.',
      zh: 'Cache-DiT 完成 MindIE SD 原生接入（PR #1004）；多模态 MoE 推理与动态 EPLB 完成多模型验证。',
    },
  },
  {
    date: '2025.11',
    tag: 'OPEN SOURCE',
    text: {
      en: 'MindIE SD officially open-sourced under Mulan PSL v2, followed by vLLM-Omni x MindIE SD native Qwen-Image acceleration.',
      zh: 'MindIE SD 基于木兰宽松许可证正式开源，随后联合 vLLM-Omni 实现 Qwen-Image 昇腾原生高性能推理。',
    },
  },
];

export interface ComposerRecipe {
  modelId: string;
  modelName: string;
  hwId: string;
  profileId: string;
  filename: string;
  lang: 'bash' | 'python';
  summary: BiText;
  activeLayers: string[];
  code: string;
}

export const COMPOSER_MODELS = [
  { id: 'minimax-h3', label: 'MiniMax-H3 (33B)' },
  { id: 'wan21', label: 'Wan2.1 / Wan2.2' },
  { id: 'qwen-image', label: 'Qwen-Image-2.1' },
  { id: 'flux', label: 'FLUX.1-dev' },
];

export const COMPOSER_HARDWARE = [
  { id: 'a2', label: 'Atlas 800I A2 (313T · 64GB)' },
  { id: 'a3', label: 'Atlas 800I A3 (560T · 64GB)' },
  { id: '950', label: 'Ascend 950PR / 950DT' },
];

export const COMPOSER_PROFILES = [
  { id: 'lossless', label: { en: 'Lossless Stack', zh: '无损加速栈' } },
  { id: 'sparse-cache', label: { en: 'Sparse + Cache', zh: '稀疏 + 缓存' } },
  { id: 'quant', label: { en: 'Quantized (INT8 / MXFP4)', zh: '极低比特量化' } },
];

export function buildComposerRecipe(
  modelId: string,
  hwId: string,
  profileId: string,
  versionOverride?: string
): ComposerRecipe {
  const ver = `v${versionOverride || RELEASE_CONFIG.version}`;
  const is950 = hwId === '950';
  const hwName =
    hwId === 'a2' ? 'Atlas 800I A2' : hwId === 'a3' ? 'Atlas 800I A3 SuperNode' : 'Ascend 950PR/950DT';

  if (modelId === 'minimax-h3') {
    if (profileId === 'lossless') {
      return {
        modelId,
        modelName: 'MiniMax-H3 (33B)',
        hwId,
        profileId,
        filename: `serve_minimax_h3_${hwId}_lossless.sh`,
        lang: 'bash',
        summary: {
          en: `8× ${hwName} lossless serving via vLLM-Omni: USP=8, TextEncoder TP=8, VAE tile parallel (8-way), distributed layerwise offload & Ascend Laser Attention.`,
          zh: `8× ${hwName} vLLM-Omni 无损服务化配置：USP=8 序列并行、文本编码器 TP=8、VAE 8 路分块并行、逐层卸载与 Laser Attention。`,
        },
        activeLayers: ['framework', 'parallel', 'kernels', 'hardware'],
        code: `# MindIE SD ${ver} × vLLM-Omni — MiniMax-H3 (33B) Lossless 8-NPU Serving
export MODEL=/path/to/MiniMax-H3
export PYTORCH_NPU_ALLOC_CONF=expandable_segments:True
export MINDIE_SD_FA_TYPE="ascend_laser_attention"
export HCCL_NPU_SOCKET_PORT_RANGE="auto"

vllm serve "\${MODEL}" \\
  --omni --host 0.0.0.0 --port 9098 --trust-remote-code \\
  --task-type fl2va \\
  --num-gpus 8 --usp 8 --ring 1 \\
  --text-encoder-tp-size 8 \\
  --vae-parallel-mode tile --vae-use-tiling --vae-patch-parallel-size 8 \\
  --enable-distributed-layerwise-offload \\
  --diffusion-attention-backend FLASH_ATTN`,
      };
    }

    if (profileId === 'sparse-cache') {
      return {
        modelId,
        modelName: 'MiniMax-H3 (33B)',
        hwId,
        profileId,
        filename: `minimax_h3_rfv3_${hwId}.py`,
        lang: 'python',
        summary: {
          en: `RainFusion ${is950 ? 'rf_v3 (EagleQBSA / BSA V3)' : 'rf_v2 (80% sparsity)'} + Triton AdaLN/SwiGLU/Residual-Gate fusion on ${hwName}.`,
          zh: `${hwName} 开启 RainFusion ${is950 ? 'rf_v3（EagleQBSA 块稀疏）' : 'rf_v2（80% 稀疏率）'} + Triton AdaLN/SwiGLU 单核融合。`,
        },
        activeLayers: ['compile', 'sparse', 'parallel', 'kernels', 'hardware'],
        code: `# MindIE SD ${ver} — MiniMax-H3 RainFusion Sparse Attention + Compilation
import torch
from mindiesd import sparse_attention
from mindiesd.compilation import CompilationConfig, MindieSDBackend

CompilationConfig.backend_mode = "npugraph_ex"
CompilationConfig.aclgraph_enable_patterns = True
# Auto-fuses MiniMax-H3 RMSNorm/RoPE & AdaLN/SwiGLU/Residual-Gate
transformer = torch.compile(transformer, backend=MindieSDBackend())

out = sparse_attention(
    q, k, v,
    head_num=24,
    input_layout="BNSD",
    sparse_type="${is950 ? 'rf_v3' : 'rf_v2'}",
    sparsity=0.8,
    ${is950 ? 'precision="mix",  # EagleQBSA: Q/K INT8 + V FP8\n    ' : ''}latent_shape_q=[t, h, w],
    latent_shape_k=[t, h, w],
)`,
      };
    }

    return {
      modelId,
      modelName: 'MiniMax-H3 (33B)',
      hwId,
      profileId,
      filename: `minimax_h3_quant_${hwId}.py`,
      lang: 'python',
      summary: {
        en: is950
          ? 'Ascend 950PR/950DT flagship low-bit path: MXAttention MXFP4 (Qmax=7.25) + W4A4 Four-Over-Six adaptive block scaling + Eagle FFN fusion.'
          : `${hwName} online W8A8 dynamic INT8 Linear + FP8 quantized attention (quant_attention) with timestep protection.`,
        zh: is950
          ? 'Ascend 950PR/950DT 旗舰低比特路径：MXAttention MXFP4（Qmax=7.25）+ 4/6 自适应动态块量化 + Eagle FFN 融合算子。'
          : `${hwName} 在线 W8A8 动态 INT8 线性层 + FP8 量化注意力，叠加时间步回退保护。`,
      },
      activeLayers: ['quant', 'sparse', 'kernels', 'hardware'],
      code: is950
        ? `# MindIE SD ${ver} — Ascend 950PR/950DT MXFP4 Attention + 4/6 Adaptive Linear
from mindiesd import (
    QuantConfig, TimestepManager, TimestepPolicyConfig,
    quantize, quant_attention,
)

policy = TimestepPolicyConfig()
policy.register(range(0, 4), "W4A8", target="w4a4_linear")
policy.register(range(4, 50), "W4A4", target="w4a4_linear")

qcfg = QuantConfig(timestep_config=policy, mxfp4_scale_alg=2)
model = quantize(model, "quant_model_description_w4a4_mxfp4_fouroversix_0.json", quant_config=qcfg)

# Data-free MXFP4 quantized attention (MXAttention Qmax=7.25 + PNQ)
attn_out = quant_attention(q, k, v, precision="mxfp4", layout="BNSD")`
        : `# MindIE SD ${ver} — ${hwName} Online INT8 + FP8 Quantized Attention
from mindiesd import FP8FAMode, OnlineQuantConfig, quant_attention

qcfg = OnlineQuantConfig(fp8_fa_mode=FP8FAMode.C8V16_TILING512)
attn_out = quant_attention(
    q, k, v,
    precision="fp8",
    layout="BNSD",
    quant_config=qcfg,
)`,
    };
  }

  if (modelId === 'qwen-image') {
    if (profileId === 'quant') {
      const method = is950 ? 'mxfp8' : 'int8';
      return {
        modelId,
        modelName: 'Qwen-Image-2.1',
        hwId,
        profileId,
        filename: `serve_qwen_image_21_${method}.sh`,
        lang: 'bash',
        summary: {
          en: `Zero-offline-calibration online W8A8 (${method.toUpperCase()}) serving on ${hwName} via vLLM-Omni + MindIE SD FLASH_ATTN backend.`,
          zh: `${hwName} 在线 W8A8（${method.toUpperCase()}）免离线校准推理，通过 vLLM-Omni 直接加载原始权重并调用 MindIE SD FLASH_ATTN。`,
        },
        activeLayers: ['framework', 'quant', 'kernels', 'hardware'],
        code: `# MindIE SD ${ver} × vLLM-Omni — Qwen-Image-2.1 Online ${method.toUpperCase()} Serving
export MODEL=/path/to/Qwen-Image-2.1
export ASCEND_RT_VISIBLE_DEVICES=0

vllm serve "\${MODEL}" \\
  --omni --served-model-name Qwen/Qwen-Image-2.1 \\
  --host 0.0.0.0 --port 8091 \\
  --num-gpus 1 --cfg-parallel-size 1 \\
  --enforce-eager --dtype bfloat16 \\
  --diffusion-attention-backend FLASH_ATTN \\
  --diffusion-quantization-config '{"transformer":{"method":"${method}"},"text_encoder":null}'`,
      };
    }

    return {
      modelId,
      modelName: 'Qwen-Image-2.1',
      hwId,
      profileId,
      filename: `serve_qwen_image_21_8npu.sh`,
      lang: 'bash',
      summary: {
        en: `8× ${hwName} Ulysses + True-CFG hybrid parallelism (--cfg-parallel-size 2 --usp 4) with MindIE SD RoPE & norm_out AdaLN fusion.`,
        zh: `8× ${hwName} Ulysses + True-CFG 混合并行（--cfg-parallel-size 2 --usp 4），配合 RoPE 与 norm_out AdaLN 编译融合。`,
      },
      activeLayers: ['framework', 'compile', 'parallel', 'kernels', 'hardware'],
      code: `# MindIE SD ${ver} × vLLM-Omni — Qwen-Image-2.1 8-NPU CFG × Ulysses Serving
export MODEL=/path/to/Qwen-Image-2.1
export ASCEND_RT_VISIBLE_DEVICES=0,1,2,3,4,5,6,7

vllm serve "\${MODEL}" \\
  --omni --served-model-name Qwen/Qwen-Image-2.1 \\
  --host 0.0.0.0 --port 8091 \\
  --num-gpus 8 \\
  --cfg-parallel-size 2 --usp 4 \\
  --dtype bfloat16 \\
  --diffusion-attention-backend FLASH_ATTN`,
    };
  }

  if (modelId === 'flux') {
    return {
      modelId,
      modelName: 'FLUX.1-dev',
      hwId,
      profileId,
      filename: `flux_mindiesd_${profileId}.py`,
      lang: 'python',
      summary: {
        en: `Diffusers / Cache-DiT native integration on ${hwName}: MindieSDBackend ACLGraph + DiTCache block reuse${profileId === 'quant' ? ' + W8A8/MXFP8 quantization' : ''}.`,
        zh: `${hwName} 原生 Diffusers / Cache-DiT 加速：MindieSDBackend ACLGraph 图下发 + DiTCache 跨步复用${profileId === 'quant' ? ' + W8A8/MXFP8 量化' : ''}。`,
      },
      activeLayers:
        profileId === 'quant'
          ? ['compile', 'quant', 'cache', 'kernels', 'hardware']
          : ['compile', 'cache', 'kernels', 'hardware'],
      code: `# MindIE SD ${ver} — FLUX.1-dev Compilation + DiTCache${profileId === 'quant' ? ' + Quantization' : ''}
import torch
from diffusers import FluxPipeline
from mindiesd import CacheAgent, CacheConfig${profileId === 'quant' ? ', quantize' : ''}
from mindiesd.compilation import CompilationConfig, MindieSDBackend

pipe = FluxPipeline.from_pretrained("/path/to/FLUX.1-dev", torch_dtype=torch.bfloat16)
${
  profileId === 'quant'
    ? `pipe.transformer = quantize(pipe.transformer, "quant_model_description_${is950 ? 'w8a8_mxfp8' : 'w8a8_dynamic'}_0.json")\n`
    : ''
}pipe.to("npu")

# Enable Pattern Fusion + Safe ACLGraph Replay
CompilationConfig.aclgraph_with_compile = True
CompilationConfig.safe_output_mode = True
pipe.transformer = torch.compile(pipe.transformer, backend=MindieSDBackend())

cache_cfg = CacheConfig(
    method="dit_block_cache",
    blocks_count=len(pipe.transformer.single_transformer_blocks),
    steps_count=28, step_start=4, step_interval=2,
)
cache_agent = CacheAgent(cache_cfg)`,
    };
  }

  // Default: Wan2.1 / Wan2.2
  if (profileId === 'lossless') {
    return {
      modelId,
      modelName: 'Wan2.1 / Wan2.2',
      hwId,
      profileId,
      filename: `wan22_usp_overlap_${hwId}.py`,
      lang: 'python',
      summary: {
        en: `8× ${hwName} Wan2.1/2.2 lossless stack: MindieSDBackend (5 Wan2.2 patterns) + Breakable ACLGraph + usp_attention dual-stream comm overlap.`,
        zh: `8× ${hwName} Wan2.1/2.2 无损加速栈：5 类 Wan2.2 编译融合 Pattern + Breakable ACLGraph + usp_attention 双流通信掩盖。`,
      },
      activeLayers: ['compile', 'parallel', 'kernels', 'hardware'],
      code: `# MindIE SD ${ver} — Wan2.2 Pattern Fusion + Breakable Graph + USP Overlap
import torch
from mindiesd.compilation import CompilationConfig, MindieSDBackend
from mindiesd.layers.usp import usp_attention

CompilationConfig.backend_mode = "aclgraph_only"
CompilationConfig.aclgraph_enable_patterns = True
CompilationConfig.aclgraph_breakpoints = ["transformer_blocks_0", "transformer_blocks_12"]
transformer = torch.compile(transformer, backend=MindieSDBackend())

# Single-call Ulysses + KV-AllGather with exposed-boundary FP8 comm quant & overlap
attn_out = usp_attention(
    q, k, v,
    ulysses_group=ulysses_pg,
    kv_gather_group=kv_gather_pg,
    overlap=True,
    comm_dtype="fp8_e4m3",
    comm_tensors=("k", "v", "out"),
    comm_quant_scope="exposed",
    backend="quant_fa",
)`,
    };
  }

  return {
    modelId,
    modelName: 'Wan2.1 / Wan2.2',
    hwId,
    profileId,
    filename: `wan21_full_stack_${profileId}.py`,
    lang: 'python',
    summary: {
      en: `Full-stack Wan2.1/2.2 acceleration (up to 11.26× combined on 8× A2): CFG=2 × Ulysses=4 + RainFusion ${is950 ? 'rf_v3 MXFP4' : 'rf_v2 (80% sparsity)'} + AttentionCache.`,
      zh: `Wan2.1/2.2 全栈加速（8× A2 实测最高 11.26× 综合提速）：CFG=2 × Ulysses=4 + RainFusion ${is950 ? 'rf_v3 MXFP4' : 'rf_v2（80% 稀疏）'} + AttentionCache。`,
    },
    activeLayers: ['compile', 'quant', 'sparse', 'cache', 'parallel', 'kernels', 'hardware'],
    code: `# MindIE SD ${ver} — Wan2.1/2.2 Full-Stack Acceleration (860.2s -> 76.4s on 8x A2)
from mindiesd import CacheAgent, CacheConfig, sparse_attention

# 1. Cross-step AttentionCache (1.66x single-card E2E gain)
cache = CacheAgent(CacheConfig(
    method="attention_cache", blocks_count=40, steps_count=50,
    step_start=8, step_interval=2,
))

# 2. Spatiotemporal RainFusion Block-Sparse Attention (80% sparsity, 1.5-1.8x)
out = sparse_attention(
    q, k, v,
    head_num=40,
    input_layout="BNSD",
    sparse_type="${is950 ? 'rf_v3' : 'rf_v2'}",
    sparsity=0.8,
    ${is950 && profileId === 'quant' ? 'precision="mxfp4",  # Hadamard + FP4 E2M1 + Qmax=7.25\n    mxfp4_dst_type_max=7.25,\n    ' : ''}latent_shape_q=[t, h, w],
    latent_shape_k=[t, h, w],
)`,
  };
}
