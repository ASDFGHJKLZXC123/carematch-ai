import { mockSummaryResult } from "../data/mockCareFlow";

// Calls the local backend, which keeps any LLM API key server-side.
// On any network/transport failure we fall back to the frontend mock so the
// prototype flow always stays usable. The backend itself also falls back to
// mock data on provider error/timeout/invalid output.
export async function fetchSymptomSummary({ symptomText, patientContext } = {}) {
  let timeout;
  try {
    const controller = new AbortController();
    timeout = window.setTimeout(() => controller.abort(), 15000);

    const response = await fetch("/api/ai/symptom-summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptomText, patientContext }),
      signal: controller.signal,
    });
    window.clearTimeout(timeout);

    if (!response.ok) throw new Error(`Backend responded ${response.status}`);
    const payload = await response.json();
    if (!isSymptomSummaryResponse(payload)) {
      throw new Error("Backend returned an invalid symptom summary");
    }

    return payload;
  } catch (error) {
    console.warn("Symptom summary request failed, using local mock:", error?.message || error);
    return { source: "mock", mode: "fallback", ...mockSummaryResult };
  } finally {
    if (timeout) window.clearTimeout(timeout);
  }
}

function isSymptomSummaryResponse(payload) {
  return (
    payload &&
    ["mock", "openai", "xai", "anthropic", "gemini", "deepseek", "qwen"].includes(payload.source) &&
    ["mock", "real", "fallback"].includes(payload.mode) &&
    typeof payload.summary === "string" &&
    typeof payload.clarifyingQuestion === "string" &&
    Array.isArray(payload.cards) &&
    payload.cards.length > 0 &&
    payload.cards.every(isClinicalCard) &&
    payload.urgency &&
    ["none", "needs_review", "urgent_guidance"].includes(payload.urgency.level) &&
    Array.isArray(payload.urgency.signals) &&
    typeof payload.urgency.message === "string"
  );
}

function isClinicalCard(card) {
  return (
    card &&
    typeof card.id === "string" &&
    typeof card.label === "string" &&
    typeof card.value === "string" &&
    typeof card.detail === "string" &&
    typeof card.confidence === "string" &&
    ["confirmed", "review", "missing"].includes(card.status)
  );
}
