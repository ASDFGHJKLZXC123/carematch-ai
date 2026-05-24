import {
  buildUserPrompt,
  JSON_INSTRUCTIONS,
  parseJsonPayload,
  postJson,
  SYSTEM_PROMPT,
} from "./common.js";

export async function qwenSymptomSummary({ symptomText, patientContext, apiKey, model, timeoutMs }) {
  const baseURL =
    process.env.QWEN_BASE_URL ||
    process.env.DASHSCOPE_BASE_URL ||
    "https://dashscope-intl.aliyuncs.com/compatible-mode/v1";
  const response = await postJson(`${baseURL}/chat/completions`, {
    providerName: "Qwen",
    timeoutMs,
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
    body: {
      model,
      messages: [
        { role: "system", content: `${SYSTEM_PROMPT}\n\n${JSON_INSTRUCTIONS}` },
        { role: "user", content: `${buildUserPrompt({ symptomText, patientContext })}\n\nReturn JSON.` },
      ],
      response_format: { type: "json_object" },
      enable_thinking: false,
      stream: false,
    },
  });

  return parseJsonPayload(response?.choices?.[0]?.message?.content, "Qwen");
}
