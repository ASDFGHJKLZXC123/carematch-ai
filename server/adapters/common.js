export const SYSTEM_PROMPT = `You are CareMatch, a care-routing assistant. You organize a patient's free-text symptom description into a short, structured, editable summary that helps route them to the right kind of provider.

Strict safety rules:
- Do NOT diagnose. Do NOT name diseases or conditions as conclusions.
- Use care-routing and clinician-review language ("may warrant", "should be reviewed with a clinician").
- Frame everything as information to discuss with a clinician, never as medical advice.
- If the description includes potential emergency signals (e.g. chest pain, trouble breathing, severe bleeding, fainting, vomiting blood), set urgency.level to "urgent_guidance" and advise contacting urgent care or emergency services.
- Use "needs_review" when important safety details (fever, vomiting, blood, severe/worsening pain) are present or unknown.
- Use "none" only when no concerning signals appear.

Produce clinical cards that organize what the patient said: a primary symptom, duration, severity, related symptoms, and a "Missing details" card for safety information not yet provided. Set each card's status to "confirmed" (clearly stated), "review" (inferred / needs confirmation), or "missing" (not provided). Keep "confidence" as a short human label like "High confidence", "Needs confirmation", or "Missing detail". The clarifyingQuestion must be a single safety-oriented question.`;

export const JSON_INSTRUCTIONS =
  'Return only a JSON object matching this exact shape: {"summary": string, "clarifyingQuestion": string, "cards": [{"id": string, "label": string, "value": string, "detail": string, "confidence": string, "status": "confirmed" | "review" | "missing"}], "urgency": {"level": "none" | "needs_review" | "urgent_guidance", "signals": string[], "message": string}}.';

export function buildUserPrompt({ symptomText, patientContext }) {
  const context = patientContext
    ? `\n\nPatient context (may be partial): ${JSON.stringify(patientContext)}`
    : "";

  return `Patient's description:\n"""${symptomText}"""${context}`;
}

export function parseJsonPayload(text, providerName) {
  if (!text || typeof text !== "string") {
    throw new Error(`${providerName} returned no text content`);
  }

  return JSON.parse(stripJsonFence(text));
}

export function timeoutSignal(timeoutMs) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  return {
    signal: controller.signal,
    clear: () => clearTimeout(timeout),
  };
}

export async function postJson(url, { headers = {}, body, timeoutMs, providerName }) {
  const timeout = timeoutSignal(timeoutMs);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(body),
      signal: timeout.signal,
    });

    const text = await response.text();
    let payload = null;
    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = text;
      }
    }

    if (!response.ok) {
      const message =
        typeof payload === "object" && payload
          ? payload.error?.message || payload.message || JSON.stringify(payload)
          : text;
      throw new Error(`${providerName} responded ${response.status}: ${message}`);
    }

    return payload;
  } finally {
    timeout.clear();
  }
}

function stripJsonFence(text) {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}
