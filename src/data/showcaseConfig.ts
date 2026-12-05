/**
 * Media & Showcase Configuration for the Flagship MiniMax-H3 × FlashGen Window.
 *
 * To activate real MiniMax-H3 MP4 playback (zero UI code changes needed):
 *   1. Upload your MiniMax-H3 `.mp4` videos as GitHub Release assets on `mindie-sd-site`
 *      (recommended for >4 MB videos to keep Git fast) OR place lightweight clips in `public/assets/`.
 *   2. Fill `baselineVideoUrl` and `flashgenVideoUrl` below and push to `main`.
 */
export const SHOWCASE_MEDIA = {
  /** Left pane: MiniMax-H3 BF16 baseline (4x Ascend 950DT, 1344x768@24fps, 8.0s, 50 steps, seed=1101) */
  baselineVideoUrl: './assets/minimax_h3_bf16.mp4',
  /** Right pane: MiniMax-H3 W8A8 online MXFP8 with 10-step BF16 prefix fallback (4x Ascend 950DT, 1344x768@24fps, 8.0s, 50 steps, seed=1101) */
  optimizedVideoUrl: './assets/minimax_h3_w8a8_mxfp8.mp4',
  /** Optional poster image URL */
  posterUrl: '',
  leftTitle: { en: 'MiniMax-H3 · BF16 Baseline', zh: 'MiniMax-H3 · BF16 基线' },
  leftTag: { en: '50 Steps · 4× 950DT', zh: '50 步 · 4× 950DT' },
  rightTitle: { en: 'MiniMax-H3 · W8A8 MXFP8', zh: 'MiniMax-H3 · W8A8 MXFP8' },
  rightTag: { en: 'Online Quant · Prefix-10 BF16', zh: '在线量化 · 前 10 步 BF16 回退' },
  caption: {
    en: 'MiniMax-H3 T2VA Alpine Meadow Accordion · 1344×768 @ 24fps · 8.0s · 32kHz Stereo Audio · seed=1101 · W8A8 MXFP8 (10-step BF16 prefix) · 4× Ascend 950DT, USP=4',
    zh: 'MiniMax-H3 草原手风琴 T2VA 实拍对比 · 1344×768 @ 24fps · 8.0s · 32kHz 双声道原生音频 · seed=1101 · W8A8 MXFP8（前 10 步 BF16 回退）· 4× Ascend 950DT，USP=4',
  },
  /** Official standalone Ascend/FlashGen distillation framework repository on GitCode */
  flashgenRepoUrl: 'https://gitcode.com/Ascend/FlashGen',
  /** Verified ModelScope LoRA weight link from examples/minimax-h3/infer.md */
  flashgenModelScopeUrl: 'https://modelscope.cn/models/FlashGen/Minimax-H3-4step-lora-flashgen',
  /** Verified MindIE SD MiniMax-H3 inference guide */
  minimaxGuideUrl: 'https://gitcode.com/Ascend/MindIE-SD/blob/dev/examples/minimax-h3/infer.md',
} as const;

export interface MiniMaxH3BenchRow {
  hardware: string;
  cards: string;
  task: string;
  duration: string;
  losslessSec: number;
  lossySec: number;
  speedup: number;
  ditStepLossy: string;
  peakMemGb: string;
  configNote: string;
}

// Verified verbatim from examples/minimax-h3/infer.md (vLLM-Omni 0.28.0, 1344x768, 49 DiT steps)
export const MINIMAX_H3_BENCHMARKS: MiniMaxH3BenchRow[] = [
  {
    hardware: 'Atlas 800I A3 SuperNode',
    cards: '8× NPU',
    task: 'T2VA · 1344×768',
    duration: '5s (124f)',
    losslessSec: 114.2,
    lossySec: 84.8,
    speedup: 1.35,
    ditStepLossy: '1.58s/step',
    peakMemGb: '22.5 GB',
    configNote: 'USP=8 + INT8 + RainFusion 80%',
  },
  {
    hardware: 'Atlas 800I A3 SuperNode',
    cards: '8× NPU',
    task: 'T2VA · 1344×768',
    duration: '15s (362f)',
    losslessSec: 599.3,
    lossySec: 401.4,
    speedup: 1.49,
    ditStepLossy: '7.82s/step',
    peakMemGb: '35.1 GB',
    configNote: 'USP=8 + INT8 + RainFusion 80%',
  },
  {
    hardware: 'Atlas 800I A2',
    cards: '8× NPU',
    task: 'T2VA · 1344×768',
    duration: '5s (124f)',
    losslessSec: 150.1,
    lossySec: 108.1,
    speedup: 1.39,
    ditStepLossy: '1.95s/step',
    peakMemGb: '22.5 GB',
    configNote: 'USP=8 + INT8 + RainFusion 80%',
  },
  {
    hardware: 'Atlas 800I A2',
    cards: '8× NPU',
    task: 'T2VA · 1344×768',
    duration: '15s (362f)',
    losslessSec: 786.2,
    lossySec: 552.5,
    speedup: 1.42,
    ditStepLossy: '10.73s/step',
    peakMemGb: '35.1 GB',
    configNote: 'USP=8 + INT8 + RainFusion 80%',
  },
  {
    hardware: 'Ascend 950PR / 950DT',
    cards: '4× NPU',
    task: 'T2VA · 1344×768',
    duration: '5s (124f)',
    losslessSec: 203.9,
    lossySec: 113.9,
    speedup: 1.79,
    ditStepLossy: '2.24s/step',
    peakMemGb: '64.4 GB',
    configNote: 'USP=4 + MXFP8 + EQBSA mix',
  },
  {
    hardware: 'Ascend 950PR / 950DT',
    cards: '4× NPU',
    task: 'T2VA · 1344×768',
    duration: '15s (362f)',
    losslessSec: 1489.2,
    lossySec: 762.2,
    speedup: 1.95,
    ditStepLossy: '15.29s/step',
    peakMemGb: '74.3 GB',
    configNote: 'USP=4 + MXFP8 + EQBSA mix',
  },
  {
    hardware: 'Ascend 950PR / 950DT',
    cards: '4× NPU',
    task: 'Ref2VA · 1344×768',
    duration: '15s (362f)',
    losslessSec: 5887.2,
    lossySec: 3037.8,
    speedup: 1.94,
    ditStepLossy: '61.24s/step',
    peakMemGb: '74.8 GB',
    configNote: 'USP=4 + MXFP8 + EQBSA mix',
  },
];

// Verbatim runnable FlashGen 4-step online LoRA commands from examples/minimax-h3/infer.md
export const FLASHGEN_SERVE_CMD = `# 1. Download FlashGen 4-step native-layout LoRA (zero weight merge)
modelscope download FlashGen/Minimax-H3-4step-lora-flashgen \\
  --local_dir "\${FLASHGEN_DIR}" \\
  --include "minimax_h3_t2va_flashgen_4step_v1.0_768p_bf16.safetensors"

# 2. Launch 8-NPU MiniMax-H3 + FlashGen online LoRA serving (Atlas A2 / A3)
export MINDIE_SD_FA_TYPE="ascend_laser_attention"
vllm serve "\${MODEL_ROOT}/FL2VA" \\
  --omni --host 0.0.0.0 --port 9098 --trust-remote-code \\
  --task-type fl2va \\
  --lora-backend peft --lora-path "\${FLASHGEN_LORA}" \\
  --num-gpus 8 --usp 8 --ring 1 --text-encoder-tp-size 8 \\
  --enable-distributed-layerwise-offload \\
  --vae-parallel-mode tile --vae-use-tiling --vae-patch-parallel-size 8 \\
  --diffusion-attention-backend FLASH_ATTN`;

export const FLASHGEN_REQUEST_CMD = `# Send 4-step 1344x768 24fps T2VA request (set scale=0.0 to compare base model)
curl -sS -X POST "http://127.0.0.1:9098/v1/videos/sync" \\
  -F "prompt=\${PROMPT}" \\
  -F 'width=1344' -F 'height=768' -F 'aspect_ratio=16:9' -F 'fps=24' \\
  -F 'num_inference_steps=4' -F 'seed=1101' \\
  -F 'extra_params={"task":"t2va","duration":5.2}' \\
  -F "lora={\\"name\\":\\"h3-flashgen-v1.0\\",\\"path\\":\\"\${FLASHGEN_LORA}\\",\\"scale\\":1.0}" \\
  -o "t2va_4step.mp4"`;
