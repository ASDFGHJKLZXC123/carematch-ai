export const initialClinicalCards = [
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
];

// Frontend-side fallback used only if the backend itself is unreachable.
// Mirrors the server mock so the prototype stays usable offline.
export const mockSummaryResult = {
  summary:
    "Recurring stomach pain for about 3 days with fatigue and mild nausea. Safety details should be confirmed with a clinician before this summary is used for care routing.",
  clarifyingQuestion:
    "Have you had a fever, vomiting, or severe pain in the last 24 hours?",
  cards: initialClinicalCards,
  urgency: {
    level: "needs_review",
    signals: [],
    message:
      "A few safety details should be reviewed with a clinician before this summary is used for care routing.",
  },
};

export const aiStatusMessages = [
  "Organizing your symptoms",
  "Checking urgency signals",
  "Preparing your care summary",
  "Finding relevant provider types",
];

export const providers = [
  {
    id: "park",
    name: "Dr. Elena Park",
    initials: "EP",
    specialty: "Gastroenterology",
    focus: "Digestive symptoms, abdominal pain, nausea",
    insurance: "Accepts Blue Shield PPO",
    availability: "Tomorrow, 2:30 PM",
    rating: "4.8",
    distance: "1.2 miles",
    location: "Mission Health Clinic",
    matchReason:
      "Dr. Park focuses on digestive symptoms and has appointment availability within 48 hours.",
    avatarTone: "teal",
  },
  {
    id: "roman",
    name: "Dr. Marcus Roman",
    initials: "MR",
    specialty: "Primary Care",
    focus: "General evaluation, referrals, care coordination",
    insurance: "Accepts Blue Shield PPO",
    availability: "Today, 5:10 PM",
    rating: "4.7",
    distance: "0.8 miles",
    location: "Civic Care Group",
    matchReason:
      "Dr. Roman can evaluate the full symptom picture and coordinate a specialist referral if needed.",
    avatarTone: "blue",
  },
  {
    id: "nguyen",
    name: "Dr. Aisha Nguyen",
    initials: "AN",
    specialty: "Internal Medicine",
    focus: "Fatigue, nausea, abdominal discomfort",
    insurance: "Accepts Blue Shield PPO",
    availability: "Friday, 10:00 AM",
    rating: "4.9",
    distance: "2.4 miles",
    location: "North Bay Medical",
    matchReason:
      "Dr. Nguyen is a strong starting point for symptoms that may need broad clinical review.",
    avatarTone: "coral",
  },
];

export const bookingDates = [
  { id: "thu", day: "Thu", date: "23", label: "Tomorrow" },
  { id: "fri", day: "Fri", date: "24", label: "This week" },
  { id: "mon", day: "Mon", date: "27", label: "Next week" },
];

export const bookingSlots = [
  { id: "930", time: "9:30 AM", available: true },
  { id: "1100", time: "11:00 AM", available: true },
  { id: "230", time: "2:30 PM", available: true },
  { id: "415", time: "4:15 PM", available: false },
];

export const visitSummary = {
  noUrgencySignals:
    "Recurring stomach pain for 3 days with fatigue and nausea. Patient denied fever, vomiting, and severe pain during intake.",
  manualContext:
    "Recurring stomach pain for 3 days with fatigue and nausea. Patient added context in their own words; safety details should be reviewed with the clinician.",
  needsReview:
    "Recurring stomach pain for 3 days with fatigue and nausea. Safety details still need review before this summary is used for care routing.",
};
