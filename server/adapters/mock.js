import { urgencyFromSymptomText } from "../safety.js";

// Mock adapter. Returns a deterministic, safe care-routing summary.
// Used directly when no API key is configured, and as the server-side
// fallback when the real provider errors, times out, or returns bad output.
export function mockSymptomSummary({ symptomText } = {}) {
  const urgency = urgencyFromSymptomText(symptomText ?? "");

  return {
    summary:
      "Recurring stomach pain for about 3 days with fatigue and mild nausea. Safety details should be confirmed with a clinician before this summary is used for care routing.",
    clarifyingQuestion:
      "Have you had a fever, vomiting, or severe pain in the last 24 hours?",
    cards: [
      {
        id: "primary",
        label: "Primary symptom",
        value: "Stomach pain",
        detail: "Recurring discomfort around the upper abdomen.",
        confidence: "High confidence",
        status: "confirmed",
      },
      {
        id: "duration",
        label: "Duration",
        value: "3 days",
        detail: "Symptoms have been present since earlier this week.",
        confidence: "High confidence",
        status: "confirmed",
      },
      {
        id: "severity",
        label: "Severity",
        value: "Moderate",
        detail: "Noticeable and distracting, but not described as severe.",
        confidence: "Needs confirmation",
        status: "review",
      },
      {
        id: "related",
        label: "Related symptoms",
        value: "Fatigue, nausea",
        detail: "Patient mentioned low energy and mild nausea.",
        confidence: "Needs confirmation",
        status: "review",
      },
      {
        id: "missing",
        label: "Missing details",
        value: "Fever, vomiting, severe pain",
        detail: "A few safety details are still unknown.",
        confidence: "Missing detail",
        status: "missing",
      },
    ],
    urgency,
  };
}
