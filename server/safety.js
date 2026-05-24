const URGENCY_RANK = {
  none: 0,
  needs_review: 1,
  urgent_guidance: 2,
};

const urgentTerms = [
  "chest pain",
  "trouble breathing",
  "shortness of breath",
  "can't breathe",
  "cannot breathe",
  "difficulty breathing",
  "severe bleeding",
  "fainted",
  "fainting",
  "unconscious",
  "vomiting blood",
  "blood in vomit",
];

const reviewTerms = ["fever", "vomiting", "blood", "severe", "worsening"];

const diagnosticConclusionPatterns = [
  /(?:^|[.!?]\s+|:\s+)you\s+(?:have|likely have|probably have|may have|might have)\b/i,
  /\byour diagnosis\s*(?:is|:)\b/i,
  /\bdiagnosis\s*(?:is|:)\b/i,
  /\bdiagnosed with\b/i,
  /\b(?:this|it)\s+(?:is|looks like|sounds like)\s+(?:appendicitis|covid|influenza|flu|pneumonia|heart attack|stroke|ulcer|gallstones|infection|food poisoning|gastritis|migraine|diabetes|cancer)\b/i,
];

export function urgencyFromSymptomText(symptomText = "") {
  const text = symptomText.toLowerCase();
  const urgentSignals = urgentTerms.filter((term) => text.includes(term));
  const reviewSignals = reviewTerms.filter((term) => text.includes(term));

  if (urgentSignals.length > 0) {
    return {
      level: "urgent_guidance",
      signals: urgentSignals,
      message:
        "Some details may need prompt attention. If symptoms are severe or worsening, contact urgent care or emergency services. Provider matching is paused for clinician review.",
    };
  }

  if (reviewSignals.length > 0) {
    return {
      level: "needs_review",
      signals: reviewSignals,
      message:
        "A few safety details should be reviewed with a clinician before this summary is used for care routing.",
    };
  }

  return {
    level: "none",
    signals: [],
    message:
      "No urgent signals were detected. This summary is meant to support, not replace, clinician review.",
  };
}

export function applySafetyOverlay(summary, symptomText) {
  const detected = urgencyFromSymptomText(symptomText);
  const current = summary.urgency ?? urgencyFromSymptomText("");
  const signals = uniqueSignals([...(current.signals ?? []), ...detected.signals]);

  if (URGENCY_RANK[detected.level] > URGENCY_RANK[current.level]) {
    return {
      ...summary,
      urgency: {
        ...detected,
        signals,
      },
    };
  }

  return {
    ...summary,
    urgency: {
      ...current,
      signals,
    },
  };
}

export function hasUnsafeClinicalWording(summary) {
  return collectSummaryText(summary).some((text) =>
    diagnosticConclusionPatterns.some((pattern) => pattern.test(text))
  );
}

function uniqueSignals(signals) {
  return [...new Set(signals.filter(Boolean))];
}

function collectSummaryText(summary) {
  return [
    summary.summary,
    summary.clarifyingQuestion,
    summary.urgency?.message,
    ...(summary.urgency?.signals ?? []),
    ...(summary.cards ?? []).flatMap((card) => [
      card.label,
      card.value,
      card.detail,
      card.confidence,
    ]),
  ].filter((value) => typeof value === "string");
}
