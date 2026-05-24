import { anthropicSymptomSummary } from "./anthropic.js";
import { deepSeekSymptomSummary } from "./deepseek.js";
import { geminiSymptomSummary } from "./gemini.js";
import { responsesSymptomSummary } from "./openai.js";
import { qwenSymptomSummary } from "./qwen.js";
import { xAiSymptomSummary } from "./xai.js";

const DEFAULT_TIMEOUT_MS = 12000;

const providerConfigs = {
  openai: {
    source: "openai",
    displayName: "OpenAI",
    envKey: "OPENAI_API_KEY",
    modelEnv: "OPENAI_MODEL",
    defaultModel: "gpt-4o-mini",
    timeoutEnv: "OPENAI_TIMEOUT_MS",
    run: (request) => responsesSymptomSummary({ ...request, providerName: "OpenAI" }),
  },
  xai: {
    source: "xai",
    displayName: "xAI Grok",
    envKey: "XAI_API_KEY",
    aliases: ["GROK_API_KEY"],
    modelEnv: "XAI_MODEL",
    defaultModel: "grok-4.3",
    timeoutEnv: "XAI_TIMEOUT_MS",
    run: xAiSymptomSummary,
  },
  anthropic: {
    source: "anthropic",
    displayName: "Anthropic Claude",
    envKey: "ANTHROPIC_API_KEY",
    modelEnv: "ANTHROPIC_MODEL",
    defaultModel: "claude-sonnet-4-6",
    timeoutEnv: "ANTHROPIC_TIMEOUT_MS",
    run: anthropicSymptomSummary,
  },
  gemini: {
    source: "gemini",
    displayName: "Google Gemini",
    envKey: "GEMINI_API_KEY",
    aliases: ["GOOGLE_API_KEY"],
    modelEnv: "GEMINI_MODEL",
    defaultModel: "gemini-2.5-flash",
    timeoutEnv: "GEMINI_TIMEOUT_MS",
    run: geminiSymptomSummary,
  },
  deepseek: {
    source: "deepseek",
    displayName: "DeepSeek",
    envKey: "DEEPSEEK_API_KEY",
    modelEnv: "DEEPSEEK_MODEL",
    defaultModel: "deepseek-v4-pro",
    timeoutEnv: "DEEPSEEK_TIMEOUT_MS",
    run: deepSeekSymptomSummary,
  },
  qwen: {
    source: "qwen",
    displayName: "Qwen",
    envKey: "QWEN_API_KEY",
    aliases: ["DASHSCOPE_API_KEY"],
    modelEnv: "QWEN_MODEL",
    defaultModel: "qwen3.6-plus",
    timeoutEnv: "QWEN_TIMEOUT_MS",
    run: qwenSymptomSummary,
  },
};

const providerAliases = {
  auto: "auto",
  mock: "mock",
  openai: "openai",
  xai: "xai",
  grok: "xai",
  gork: "xai",
  anthropic: "anthropic",
  claude: "anthropic",
  gemini: "gemini",
  google: "gemini",
  deepseek: "deepseek",
  qwen: "qwen",
  dashscope: "qwen",
};

export function resolveProvider() {
  const requested = normalizeProvider(process.env.LLM_PROVIDER || "auto");
  if (requested === "mock") {
    return null;
  }

  if (requested !== "auto") {
    return buildRuntimeConfig(providerConfigs[requested]);
  }

  for (const provider of Object.values(providerConfigs)) {
    const runtimeConfig = buildRuntimeConfig(provider);
    if (runtimeConfig) {
      return runtimeConfig;
    }
  }

  return null;
}

export function providerHealth() {
  const requested = normalizeProvider(process.env.LLM_PROVIDER || "auto");
  const runtimeConfig = resolveProvider();

  return {
    requested,
    active: runtimeConfig?.source ?? "mock",
    configured: Boolean(runtimeConfig),
  };
}

export function supportedProviderNames() {
  return Object.keys(providerConfigs);
}

function normalizeProvider(providerName) {
  return providerAliases[String(providerName).trim().toLowerCase()] ?? "auto";
}

function buildRuntimeConfig(provider) {
  if (!provider) {
    return null;
  }

  const apiKey = findEnvValue([provider.envKey, ...(provider.aliases ?? [])]);
  if (!apiKey) {
    return null;
  }

  return {
    source: provider.source,
    displayName: provider.displayName,
    apiKey,
    model: process.env[provider.modelEnv] || provider.defaultModel,
    timeoutMs: Number(process.env[provider.timeoutEnv] || process.env.LLM_TIMEOUT_MS || DEFAULT_TIMEOUT_MS),
    run: provider.run,
  };
}

function findEnvValue(names) {
  return names.map((name) => process.env[name]).find(Boolean);
}
