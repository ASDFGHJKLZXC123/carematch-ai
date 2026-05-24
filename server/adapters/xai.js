import { responsesSymptomSummary } from "./openai.js";

export async function xAiSymptomSummary({ symptomText, patientContext, apiKey, model, timeoutMs }) {
  return responsesSymptomSummary({
    symptomText,
    patientContext,
    apiKey,
    model,
    timeoutMs,
    providerName: "xAI",
    baseURL: process.env.XAI_BASE_URL || "https://api.x.ai/v1",
    store: false,
  });
}
