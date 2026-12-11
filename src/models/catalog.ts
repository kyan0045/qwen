export type QwenCapability = "chat" | "thinking" | "tools" | "vision" | "code" | "embed";

export type QwenThinkingMode = "hybrid" | "always" | "none";

export type QwenFamily =
  | "qwen4"
  | "qwen3.8-flash"
  | "qwen3.8"
  | "qwen3.7"
  | "qwen3.6"
  | "qwen3.5"
  | "qwen3-next"
  | "qwen3-coder-next"
  | "qwen3-coder"
  | "qwen3"
  | "qwen3-vl"
  | "qwen3-embedding"
  | "qwq"
  | "qwen2.5-coder"
  | "qwen2.5"
  | "qwen2.5-vl"
  | "qwen2"
  | "qwen2-math"
  | "codeqwen"
  | "qwen1.5";

export interface QwenModel {
  id: string;
  name: string;
  family: QwenFamily;
  params?: string;
  paramCount?: number;
  contextWindow: number;
  maxOutput: number;
  capabilities: readonly QwenCapability[];
  thinking: QwenThinkingMode;
  legacy?: boolean;
  preview?: boolean;
  cloudOnly?: boolean;
  embeddingDimensions?: number;
  ollamaTag?: string;
  dashscopeId?: string;
  openrouterId?: string;
  notes?: string;
}

export const FAMILY_RANK: Record<QwenFamily, number> = {
  qwen4: 108,
  "qwen3.8-flash": 92,
  "qwen3.8": 100,
  "qwen3.7": 96,
  "qwen3.6": 94,
  "qwen3.5": 88,
  "qwen3-next": 82,
  "qwen3-coder-next": 84,
  "qwen3-coder": 80,
  qwen3: 72,
  "qwen3-vl": 70,
  "qwen3-embedding": 70,
  qwq: 66,
  "qwen2.5-coder": 42,
  "qwen2.5": 36,
  "qwen2.5-vl": 34,
  qwen2: 22,
  "qwen2-math": 20,
  codeqwen: 18,
  "qwen1.5": 8,
};

export const QWEN4_MAX: QwenModel = {
  id: "qwen4-max",
  name: "Qwen4 Max",
  family: "qwen4",
  params: "2.4T-A71B",
  paramCount: 2400,
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen4-max",
  openrouterId: "qwen/qwen4-max",
  notes:
    "Flagship of the Qwen4 generation. MoE with 2.4T total / 71B active parameters (+328B n-gram embeddings), 1M context, native vision and video understanding. Standard max output is 131072 tokens (higher in extended reasoning modes depending on provider configuration). Replaces the retired qwen4-max-preview alias.",
};

export const QWEN4_35B: QwenModel = {
  id: "qwen4-35b-a3b",
  name: "Qwen4 35B-A3B",
  family: "qwen4",
  params: "35B-A3B",
  paramCount: 35,
  contextWindow: 1048576,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen4:35b-a3b",
  dashscopeId: "qwen4-35b-a3b",
  openrouterId: "qwen/qwen4-35b-a3b",
  notes:
    "First open-weight Qwen4 release (Apache 2.0). MoE with 35B total / ~3B active parameters (+20B per-layer n-gram embeddings and 2B MTP), native 1M context (1048576 tokens) via hybrid Gated DeltaNet + Qwen Sparse Attention, and native vision/video input. Up to 131072 standard output tokens (up to 256K with thinking enabled). Also available as the default `qwen4` tag in Ollama.",
};

export const QWEN4_35B_A3B: QwenModel = QWEN4_35B;

export const QWEN3_8_27B: QwenModel = {
  id: "qwen3.8-27b",
  name: "Qwen3.8 27B",
  family: "qwen3.8",
  params: "27B",
  paramCount: 27,
  contextWindow: 262144,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.8:27b",
  dashscopeId: "qwen3.8-27b",
  openrouterId: "qwen/qwen3.8-27b",
  notes:
    "Newest 27B release. 262144 tokens natively and up to 1M with YaRN; the hosted API serves 1M. Thinking is on by default and reasoning depth is tunable with reasoning_effort.",
};

export const QWEN3_8_FLASH: QwenModel = {
  id: "qwen3.8-flash-next",
  name: "Qwen3.8-Flash-Next",
  family: "qwen3.8-flash",
  params: "125B-A6B",
  paramCount: 125,
  contextWindow: 262144,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  preview: true,
  ollamaTag: "qwen3.8-flash-next:125b-a6b-q4_K_M",
  notes:
    "First open-weight preview of the Qwen4 architecture. MoE with 125B total / 6B active per token (+51B n-gram embeddings). 262144 tokens natively, 1M with YaRN. Pinned upstream: open-weights release (Ollama library / Hugging Face Qwen org); for the managed API use id qwen3.8-flash (dashscope id qwen3.8-flash, 1M context).",
};

export const QWEN3_8_FLASH_NEXT: QwenModel = QWEN3_8_FLASH;

export const QWEN3_8_MAX: QwenModel = {
  id: "qwen3.8-max",
  name: "Qwen3.8 Max",
  family: "qwen3.8",
  params: "2.4T-A95B",
  paramCount: 2400,
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.8-max",
  openrouterId: "qwen/qwen3.8-max",
  notes:
    "Flagship of the Qwen3.8 generation. MoE with 2.4T total / 95B active parameters, 1M context, native vision-language. Bare alias: floats to the latest Max checkpoint (currently equivalent to a dated snapshot such as qwen3.8-max-0902); pin to a dated id for reproducibility. Verify context/output against the DashScope model page.",
};

export const QWEN3_8_MAX_0902: QwenModel = {
  id: "qwen3.8-max-0902",
  name: "Qwen3.8 Max 0902",
  family: "qwen3.8",
  params: "2.4T-A95B",
  paramCount: 2400,
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.8-max-0902",
  openrouterId: "qwen/qwen3.8-max-0902",
  notes:
    "Pinned September 2026 snapshot of the Qwen3.8 Max flagship (dashscope id qwen3.8-max-0902); prefer dated ids over the floating qwen3.8-max alias.",
};

export const QWEN3_8_MAX_PRIME: QwenModel = {
  id: "qwen3.8-max-prime",
  name: "Qwen3.8 Max Prime",
  family: "qwen3.8",
  params: "2.4T-A95B",
  paramCount: 2400,
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  openrouterId: "qwen/qwen3.8-max-prime",
  notes:
    "High-throughput enterprise serving tier of Qwen3.8 Max (~1.5x-2x faster output speed). Same 2.4T-A95B MoE backbone, 1M context, native vision-language, and reasoning. Routed via OpenRouter (qwen/qwen3.8-max-prime); no standalone DashScope wire id is configured.",
};

export const QWEN3_8_2_4T_A95B: QwenModel = {
  id: "qwen3.8-2.4t-a95b",
  name: "Qwen3.8 2.4T-A95B",
  family: "qwen3.8",
  params: "2.4T-A95B",
  paramCount: 2400,
  contextWindow: 262144,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "code"],
  thinking: "always",
  cloudOnly: true,
  dashscopeId: "qwen3.8-2.4t-a95b",
  openrouterId: "qwen/qwen3.8-2.4t-a95b",
  notes:
    "Open-weight Max-class foundation checkpoint. Text only, always thinks. 262144 tokens natively and up to 1M with YaRN; the hosted API serves 1M. ~5TB of weights: data-center scale, not locally runnable in practice.",
};

export const QWEN3_8_FLASH_API: QwenModel = {
  id: "qwen3.8-flash",
  name: "Qwen3.8 Flash",
  family: "qwen3.8",
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.8-flash",
  openrouterId: "qwen/qwen3.8-flash",
  notes:
    "Managed production counterpart of the Qwen4-architecture preview (dashscope/openrouter id qwen3.8-flash, 1M context). Bare alias that floats; for the open weights see Qwen3.8-Flash-Next (id qwen3.8-flash-next).",
};

export const QWEN3_8_OMNI_FLASH: QwenModel = {
  id: "qwen3.8-omni-flash",
  name: "Qwen3.8-Omni-Flash",
  family: "qwen3.8",
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.8-omni-flash",
  openrouterId: "qwen/qwen3.8-omni-flash",
  notes:
    "Hosted omni model: text, image, audio and video understanding with text output, adjustable thinking and web search. 1M context, 131072 output tokens. Pinned to dashscope/openrouter id qwen3.8-omni-flash. Audio and video input are model-side capabilities; this SDK sends text and image parts only.",
};

export const QWEN3_7_MAX: QwenModel = {
  id: "qwen3.7-max",
  name: "Qwen3.7 Max",
  family: "qwen3.7",
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.7-max",
  openrouterId: "qwen/qwen3.7-max",
  notes:
    "Flagship of the Qwen3.7 generation for agentic coding and long-horizon tasks. Bare alias (floats; pin to a dated snapshot such as qwen3.7-max-2026-06-08 for reproducibility). Cataloged as text-only; later dated snapshots add vision, so verify capabilities against the upstream model page before relying on vision.",
};

export const QWEN3_7_PLUS: QwenModel = {
  id: "qwen3.7-plus",
  name: "Qwen3.7 Plus",
  family: "qwen3.7",
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.7-plus",
  openrouterId: "qwen/qwen3.7-plus",
  notes:
    "Balanced multimodal hybrid agent model; vision-language upgrade over the text-only Max. Bare alias (floats; pin to a dated snapshot such as qwen3.7-plus-2026-05-26 for reproducibility).",
};

export const QWEN3_7_FLASH: QwenModel = {
  id: "qwen3.7-flash",
  name: "Qwen3.7 Flash",
  family: "qwen3.7",
  contextWindow: 1000000,
  maxOutput: 131072,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.7-flash",
  openrouterId: "qwen/qwen3.7-flash",
  notes:
    "Lightweight high-throughput multimodal model with function calling and 1M context. Bare alias (floats; pin to a dated snapshot such as qwen3.7-flash-2026-07-15 for reproducibility).",
};

export const QWEN3_6_27B: QwenModel = {
  id: "qwen3.6-27b",
  name: "Qwen3.6 27B",
  family: "qwen3.6",
  params: "27B",
  paramCount: 27,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.6:27b",
  dashscopeId: "qwen3.6-27b",
  openrouterId: "qwen/qwen3.6-27b",
  notes: "Upgrades to agentic coding and thinking preservation.",
};

export const QWEN3_6_35B: QwenModel = {
  id: "qwen3.6-35b-a3b",
  name: "Qwen3.6 35B-A3B",
  family: "qwen3.6",
  params: "35B-A3B",
  paramCount: 35,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.6:35b-a3b",
  dashscopeId: "qwen3.6-35b-a3b",
  openrouterId: "qwen/qwen3.6-35b-a3b",
  notes: "MoE with 3B activated parameters.",
};

export const QWEN3_6_PLUS: QwenModel = {
  id: "qwen3.6-plus",
  name: "Qwen3.6 Plus",
  family: "qwen3.6",
  contextWindow: 1000000,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.6-plus",
  openrouterId: "qwen/qwen3.6-plus",
  notes: "Hosted production model for repository work, visual coding and multi-step execution.",
};

export const QWEN3_6_FLASH: QwenModel = {
  id: "qwen3.6-flash",
  name: "Qwen3.6 Flash",
  family: "qwen3.6",
  contextWindow: 1000000,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.6-flash",
  openrouterId: "qwen/qwen3.6-flash",
  notes: "Hosted high-throughput multimodal model with 1M context.",
};

export const QWEN3_6_MAX_PREVIEW: QwenModel = {
  id: "qwen3.6-max-preview",
  name: "Qwen3.6 Max Preview",
  family: "qwen3.6",
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  preview: true,
  cloudOnly: true,
  dashscopeId: "qwen3.6-max-preview",
  openrouterId: "qwen/qwen3.6-max-preview",
  notes: "Hosted preview with stronger coding agents and instruction following than Qwen3.6-Plus.",
};

export const QWEN3_5_0_8B: QwenModel = {
  id: "qwen3.5-0.8b",
  name: "Qwen3.5 0.8B",
  family: "qwen3.5",
  params: "0.8B",
  paramCount: 0.8,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:0.8b",
  notes: "Tiny multimodal model; fits on modest hardware.",
};

export const QWEN3_5_2B: QwenModel = {
  id: "qwen3.5-2b",
  name: "Qwen3.5 2B",
  family: "qwen3.5",
  params: "2B",
  paramCount: 2,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:2b",
};

export const QWEN3_5_4B: QwenModel = {
  id: "qwen3.5-4b",
  name: "Qwen3.5 4B",
  family: "qwen3.5",
  params: "4B",
  paramCount: 4,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:4b",
};

export const QWEN3_5_9B: QwenModel = {
  id: "qwen3.5-9b",
  name: "Qwen3.5 9B",
  family: "qwen3.5",
  params: "9B",
  paramCount: 9,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:9b",
  openrouterId: "qwen/qwen3.5-9b",
  notes: "Default tag for the Qwen3.5 family.",
};

export const QWEN3_5_27B: QwenModel = {
  id: "qwen3.5-27b",
  name: "Qwen3.5 27B",
  family: "qwen3.5",
  params: "27B",
  paramCount: 27,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:27b",
  openrouterId: "qwen/qwen3.5-27b",
};

export const QWEN3_5_27B_CODING: QwenModel = {
  id: "qwen3.5-27b-coding",
  name: "Qwen3.5 27B Coding",
  family: "qwen3.5",
  params: "27B",
  paramCount: 27,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:27b-coding",
  notes: "Code-tuned variant of Qwen3.5 27B.",
};

export const QWEN3_5_35B: QwenModel = {
  id: "qwen3.5-35b-a3b",
  name: "Qwen3.5 35B-A3B",
  family: "qwen3.5",
  params: "35B-A3B",
  paramCount: 35,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:35b-a3b",
  openrouterId: "qwen/qwen3.5-35b-a3b",
  notes: "MoE with 3B activated parameters; strong quality-per-FLOP.",
};

export const QWEN3_5_35B_CODING: QwenModel = {
  id: "qwen3.5-35b-a3b-coding",
  name: "Qwen3.5 35B-A3B Coding",
  family: "qwen3.5",
  params: "35B-A3B",
  paramCount: 35,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:35b-a3b-coding",
};

export const QWEN3_5_122B: QwenModel = {
  id: "qwen3.5-122b-a10b",
  name: "Qwen3.5 122B-A10B",
  family: "qwen3.5",
  params: "122B-A10B",
  paramCount: 122,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3.5:122b-a10b",
  openrouterId: "qwen/qwen3.5-122b-a10b",
};

export const QWEN3_5_397B_CLOUD: QwenModel = {
  id: "qwen3.5-397b-a17b",
  name: "Qwen3.5 397B-A17B (cloud)",
  family: "qwen3.5",
  params: "397B-A17B",
  paramCount: 397,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  ollamaTag: "qwen3.5:397b-cloud",
  openrouterId: "qwen/qwen3.5-397b-a17b",
  notes: "Runs via Ollama cloud rather than locally.",
};

export const QWEN3_5_PLUS: QwenModel = {
  id: "qwen3.5-plus",
  name: "Qwen3.5 Plus",
  family: "qwen3.5",
  contextWindow: 1000000,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.5-plus",
  notes: "Hosted large-scale multimodal model with 1M context.",
};

export const QWEN3_5_FLASH: QwenModel = {
  id: "qwen3.5-flash",
  name: "Qwen3.5 Flash",
  family: "qwen3.5",
  contextWindow: 1000000,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "vision", "code"],
  thinking: "hybrid",
  cloudOnly: true,
  dashscopeId: "qwen3.5-flash",
  notes: "Hosted high-throughput multimodal model with 1M context.",
};

export const QWEN3_NEXT_80B: QwenModel = {
  id: "qwen3-next-80b-a3b",
  name: "Qwen3-Next 80B-A3B",
  family: "qwen3-next",
  params: "80B-A3B",
  paramCount: 80,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3-next:80b-a3b",
  dashscopeId: "qwen3-next-80b-a3b-instruct",
  openrouterId: "qwen/qwen3-next-80b-a3b-instruct",
  notes: "Parameter-efficiency and inference-speed focused architecture.",
};

export const QWEN3_CODER_NEXT: QwenModel = {
  id: "qwen3-coder-next",
  name: "Qwen3-Coder-Next",
  family: "qwen3-coder-next",
  params: "80B-A3B",
  paramCount: 80,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3-coder-next:latest",
  openrouterId: "qwen/qwen3-coder-next",
  notes:
    "Coding-focused MoE: 80B total / 3B activated parameters. Pinned upstream: Qwen/Qwen3-Coder-Next on Hugging Face and the Ollama library entry.",
};

export const QWEN3_CODER_30B: QwenModel = {
  id: "qwen3-coder-30b",
  name: "Qwen3-Coder 30B-A3B",
  family: "qwen3-coder",
  params: "30B-A3B",
  paramCount: 30,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3-coder:30b",
  dashscopeId: "qwen3-coder-flash",
  openrouterId: "qwen/qwen3-coder-30b-a3b-instruct",
  notes: "30B total / 3.3B activated. 256K native context, up to 1M with YaRN.",
};

export const QWEN3_CODER_480B: QwenModel = {
  id: "qwen3-coder-480b",
  name: "Qwen3-Coder 480B-A35B",
  family: "qwen3-coder",
  params: "480B-A35B",
  paramCount: 480,
  contextWindow: 262144,
  maxOutput: 65536,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3-coder:480b",
  dashscopeId: "qwen3-coder-plus",
  openrouterId: "qwen/qwen3-coder-plus",
  notes: "Flagship agentic coder. 256K native, 1M with YaRN. Needs ~250GB for local.",
};

export const QWEN3_0_6B: QwenModel = {
  id: "qwen3-0.6b",
  name: "Qwen3 0.6B",
  family: "qwen3",
  params: "0.6B",
  paramCount: 0.6,
  contextWindow: 32768,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools"],
  thinking: "hybrid",
  ollamaTag: "qwen3:0.6b",
  dashscopeId: "qwen3-0.6b",
  openrouterId: "qwen/qwen3-0.6b",
};

export const QWEN3_1_7B: QwenModel = {
  id: "qwen3-1.7b",
  name: "Qwen3 1.7B",
  family: "qwen3",
  params: "1.7B",
  paramCount: 1.7,
  contextWindow: 32768,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools"],
  thinking: "hybrid",
  ollamaTag: "qwen3:1.7b",
  dashscopeId: "qwen3-1.7b",
  openrouterId: "qwen/qwen3-1.7b",
};

export const QWEN3_4B: QwenModel = {
  id: "qwen3-4b",
  name: "Qwen3 4B",
  family: "qwen3",
  params: "4B",
  paramCount: 4,
  contextWindow: 32768,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:4b",
  dashscopeId: "qwen3-4b",
  openrouterId: "qwen/qwen3-4b",
  notes: "Rivals Qwen2.5-72B-Instruct on many benchmarks.",
};

export const QWEN3_8B: QwenModel = {
  id: "qwen3-8b",
  name: "Qwen3 8B",
  family: "qwen3",
  params: "8B",
  paramCount: 8,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:8b",
  dashscopeId: "qwen3-8b",
  openrouterId: "qwen/qwen3-8b",
};

export const QWEN3_14B: QwenModel = {
  id: "qwen3-14b",
  name: "Qwen3 14B",
  family: "qwen3",
  params: "14B",
  paramCount: 14,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:14b",
  dashscopeId: "qwen3-14b",
  openrouterId: "qwen/qwen3-14b",
};

export const QWEN3_32B: QwenModel = {
  id: "qwen3-32b",
  name: "Qwen3 32B",
  family: "qwen3",
  params: "32B",
  paramCount: 32,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:32b",
  dashscopeId: "qwen3-32b",
  openrouterId: "qwen/qwen3-32b",
};

export const QWEN3_30B_A3B: QwenModel = {
  id: "qwen3-30b-a3b",
  name: "Qwen3 30B-A3B",
  family: "qwen3",
  params: "30B-A3B",
  paramCount: 30,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:30b-a3b",
  dashscopeId: "qwen3-30b-a3b",
  openrouterId: "qwen/qwen3-30b-a3b",
  notes: "MoE: 128 experts, 8 activated. Outperforms QwQ-32B at 1/10th activated params.",
};

export const QWEN3_235B_A22B: QwenModel = {
  id: "qwen3-235b-a22b",
  name: "Qwen3 235B-A22B",
  family: "qwen3",
  params: "235B-A22B",
  paramCount: 235,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "hybrid",
  ollamaTag: "qwen3:235b-a22b",
  dashscopeId: "qwen3-235b-a22b",
  openrouterId: "qwen/qwen3-235b-a22b",
  notes: "Flagship Qwen3 MoE.",
};

export const QWEN3_VL_8B: QwenModel = {
  id: "qwen3-vl-8b",
  name: "Qwen3-VL 8B",
  family: "qwen3-vl",
  params: "8B",
  paramCount: 8,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3-vl:8b",
  dashscopeId: "qwen3-vl-8b-instruct",
  openrouterId: "qwen/qwen3-vl-8b-instruct",
};

export const QWEN3_VL_32B: QwenModel = {
  id: "qwen3-vl-32b",
  name: "Qwen3-VL 32B",
  family: "qwen3-vl",
  params: "32B",
  paramCount: 32,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3-vl:32b",
  dashscopeId: "qwen3-vl-32b-instruct",
  openrouterId: "qwen/qwen3-vl-32b-instruct",
};

export const QWEN3_VL_235B: QwenModel = {
  id: "qwen3-vl-235b",
  name: "Qwen3-VL 235B",
  family: "qwen3-vl",
  params: "235B-A22B",
  paramCount: 235,
  contextWindow: 262144,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "vision"],
  thinking: "hybrid",
  ollamaTag: "qwen3-vl:235b",
  dashscopeId: "qwen3-vl-235b-a22b-instruct",
  openrouterId: "qwen/qwen3-vl-235b-a22b-instruct",
  notes: "Most powerful vision-language model in the Qwen family.",
};

export const QWEN3_EMBEDDING_0_6B: QwenModel = {
  id: "qwen3-embedding-0.6b",
  name: "Qwen3-Embedding 0.6B",
  family: "qwen3-embedding",
  params: "0.6B",
  paramCount: 0.6,
  contextWindow: 32768,
  maxOutput: 0,
  capabilities: ["embed"],
  thinking: "none",
  embeddingDimensions: 1024,
  ollamaTag: "qwen3-embedding:0.6b",
  openrouterId: "qwen/qwen3-embedding-0.6b",
  notes: "Output dims 32-1024.",
};

export const QWEN3_EMBEDDING_4B: QwenModel = {
  id: "qwen3-embedding-4b",
  name: "Qwen3-Embedding 4B",
  family: "qwen3-embedding",
  params: "4B",
  paramCount: 4,
  contextWindow: 32768,
  maxOutput: 0,
  capabilities: ["embed"],
  thinking: "none",
  embeddingDimensions: 2560,
  ollamaTag: "qwen3-embedding:4b",
  openrouterId: "qwen/qwen3-embedding-4b",
};

export const QWEN3_EMBEDDING_8B: QwenModel = {
  id: "qwen3-embedding-8b",
  name: "Qwen3-Embedding 8B",
  family: "qwen3-embedding",
  params: "8B",
  paramCount: 8,
  contextWindow: 32768,
  maxOutput: 0,
  capabilities: ["embed"],
  thinking: "none",
  embeddingDimensions: 4096,
  ollamaTag: "qwen3-embedding:8b",
  dashscopeId: "text-embedding-v4",
  openrouterId: "qwen/qwen3-embedding-8b",
  notes:
    "Ranked No.1 on MTEB multilingual (June 2025, 70.58). Output dims 32-4096, 100+ languages.",
};

export const QWQ_32B: QwenModel = {
  id: "qwq-32b",
  name: "QwQ 32B",
  family: "qwq",
  params: "32B",
  paramCount: 32,
  contextWindow: 131072,
  maxOutput: 32768,
  capabilities: ["chat", "thinking", "tools", "code"],
  thinking: "always",
  ollamaTag: "qwq:32b",
  dashscopeId: "qwq-plus",
  openrouterId: "qwen/qwq-32b",
  notes: "Dedicated reasoning model. Always thinks; there is no non-thinking mode.",
};

export const QWEN2_5_72B: QwenModel = {
  id: "qwen2.5-72b",
  name: "Qwen2.5 72B",
  family: "qwen2.5",
  params: "72B",
  paramCount: 72,
  contextWindow: 131072,
  maxOutput: 8192,
  capabilities: ["chat", "tools", "code"],
  thinking: "none",
  legacy: true,
  ollamaTag: "qwen2.5:72b",
  dashscopeId: "qwen2.5-72b-instruct",
  openrouterId: "qwen/qwen-2.5-72b-instruct",
};

export const QWEN2_5_CODER_32B: QwenModel = {
  id: "qwen2.5-coder-32b",
  name: "Qwen2.5-Coder 32B",
  family: "qwen2.5-coder",
  params: "32B",
  paramCount: 32,
  contextWindow: 131072,
  maxOutput: 8192,
  capabilities: ["chat", "tools", "code"],
  thinking: "none",
  legacy: true,
  ollamaTag: "qwen2.5-coder:32b",
  dashscopeId: "qwen2.5-coder-32b-instruct",
  openrouterId: "qwen/qwen-2.5-coder-32b-instruct",
};

export const QWEN2_5_VL_32B: QwenModel = {
  id: "qwen2.5-vl-32b",
  name: "Qwen2.5-VL 32B",
  family: "qwen2.5-vl",
  params: "32B",
  paramCount: 32,
  contextWindow: 131072,
  maxOutput: 8192,
  capabilities: ["chat", "vision"],
  thinking: "none",
  legacy: true,
  // Upstream Ollama repo spelling (no dash): qwen2.5vl.
  ollamaTag: "qwen2.5vl:32b",
  dashscopeId: "qwen2.5-vl-32b-instruct",
  openrouterId: "qwen/qwen2.5-vl-32b-instruct",
};

export const QWEN_TURBO: QwenModel = {
  id: "qwen-turbo",
  name: "Qwen-Turbo",
  family: "qwen2.5",
  contextWindow: 1000000,
  maxOutput: 8192,
  capabilities: ["chat"],
  thinking: "none",
  dashscopeId: "qwen-turbo",
  openrouterId: "qwen/qwen-turbo",
  cloudOnly: true,
  notes: "Hosted only. Cheapest hosted option with a 1M-token context window.",
};

export const QWEN_PLUS: QwenModel = {
  id: "qwen-plus",
  name: "Qwen-Plus",
  family: "qwen2.5",
  contextWindow: 131072,
  maxOutput: 8192,
  capabilities: ["chat", "tools", "code"],
  thinking: "none",
  dashscopeId: "qwen-plus",
  openrouterId: "qwen/qwen-plus",
  cloudOnly: true,
};

export const QWEN_MAX: QwenModel = {
  id: "qwen-max",
  name: "Qwen-Max",
  family: "qwen2.5",
  contextWindow: 32768,
  maxOutput: 8192,
  capabilities: ["chat", "tools", "code"],
  thinking: "none",
  dashscopeId: "qwen-max",
  openrouterId: "qwen/qwen-max",
  cloudOnly: true,
  notes: "Hosted flagship of the Qwen2.5 era.",
};
