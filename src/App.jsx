import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  HeartPulse,
  Info,
  MapPin,
  MessageCircle,
  Mic,
  Paperclip,
  Pencil,
  SearchCheck,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";
import {
  bookingDates,
  bookingSlots,
  initialClinicalCards,
  providers,
  visitSummary,
} from "./data/mockCareFlow";
import { fetchSymptomSummary } from "./api/symptomSummary";

const DEFAULT_CLARIFYING_QUESTION =
  "Have you had a fever, vomiting, or severe pain in the last 24 hours?";

const progressByScreen = {
  welcome: 8,
  chat: 14,
  streaming: 22,
  cards: 32,
  clarify: 42,
  review: 54,
  recommend: 64,
  matches: 74,
  detail: 82,
  booking: 90,
  confirmation: 100,
  lowConfidence: 68,
};

const promptChips = [
  "Stomach pain for 3 days",
  "Stomach pain and fatigue",
  "Nausea with stomach pain",
  "Unsure who to see for stomach pain",
];

const loadingSteps = [
  {
    id: "organize",
    label: "Organizing symptoms",
    detail: "Grouping symptoms, timing, and related details.",
    icon: ClipboardCheck,
  },
  {
    id: "safety",
    label: "Checking safety signals",
    detail: "Looking for details that may need prompt attention.",
    icon: ShieldCheck,
  },
  {
    id: "summary",
    label: "Preparing editable summary",
    detail: "Turning intake details into cards you can review.",
    icon: Pencil,
  },
  {
    id: "routing",
    label: "Routing to provider type",
    detail: "Preparing the next care-direction step.",
    icon: Stethoscope,
  },
];

const loadingPreviewCards = [
  "Main concern",
  "Timing",
  "Symptom context",
  "Safety details",
  "Care direction",
];

const clinicalCardStatusMeta = {
  confirmed: {
    label: "Confirmed",
    icon: CheckCircle2,
  },
  review: {
    label: "Review",
    icon: Clock3,
  },
  missing: {
    label: "Missing",
    icon: AlertTriangle,
  },
};

const urgentClarifyingTerms = [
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

const reviewClarifyingTerms = ["fever", "vomiting", "blood", "severe", "worsening"];

const screenTitles = {
  welcome: "CareMatch",
  chat: "New intake",
  streaming: "Care summary",
  cards: "Review details",
  clarify: "One question",
  review: "Summary review",
  recommend: "Care direction",
  matches: "Provider matches",
  detail: "Provider detail",
  booking: "Book visit",
  confirmation: "Confirmed",
  lowConfidence: "More details needed",
};

function App() {
  const [screen, setScreen] = useState("welcome");
  const [symptomText, setSymptomText] = useState(
    "I've had stomach pain for 3 days and feel tired and nauseous."
  );
  const [cards, setCards] = useState(initialClinicalCards);
  const [aiResult, setAiResult] = useState(null);
  const [editingCard, setEditingCard] = useState(null);
  const [clarifyingAnswer, setClarifyingAnswer] = useState("");
  const [explanation, setExplanation] = useState("");
  const [streamStep, setStreamStep] = useState(0);
  const [revealedCards, setRevealedCards] = useState(0);
  const [selectedProviderId, setSelectedProviderId] = useState(providers[0].id);
  const [selectedDate, setSelectedDate] = useState(bookingDates[0].id);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [lowConfidenceReturnScreen, setLowConfidenceReturnScreen] = useState("clarify");
  const [clarifyingSafetyLevel, setClarifyingSafetyLevel] = useState(null);

  const selectedProvider = useMemo(
    () => providers.find((provider) => provider.id === selectedProviderId) ?? providers[0],
    [selectedProviderId]
  );
  const selectedDateInfo = useMemo(
    () => bookingDates.find((date) => date.id === selectedDate) ?? bookingDates[0],
    [selectedDate]
  );
  const selectedSlotInfo = useMemo(
    () => bookingSlots.find((slot) => slot.id === selectedSlot) ?? bookingSlots[2],
    [selectedSlot]
  );

  const progress = progressByScreen[screen] ?? 8;
  const currentScreenTitle =
    screen === "cards" && aiResult?.urgency?.level === "urgent_guidance"
      ? "Safety review"
      : screenTitles[screen];
  // Prefer the AI-organized safe summary; fall back to the mock-derived one.
  const careSummary = aiResult?.summary ?? getCareSummary(clarifyingAnswer);
  const clarifyingQuestion = aiResult?.clarifyingQuestion ?? DEFAULT_CLARIFYING_QUESTION;

  useEffect(() => {
    if (screen !== "streaming") return undefined;

    setStreamStep(0);
    setRevealedCards(0);

    const statusTimer = window.setInterval(() => {
      setStreamStep((current) => Math.min(current + 1, loadingSteps.length - 1));
    }, 760);

    const cardTimer = window.setInterval(() => {
      setRevealedCards((current) => Math.min(current + 1, loadingPreviewCards.length));
    }, 540);

    let cancelled = false;
    // Run the real request and a minimum animation window together so the
    // "AI is working" reveal always feels intentional, even on a fast reply.
    const minAnimation = new Promise((resolve) => window.setTimeout(resolve, 2600));
    Promise.all([
      fetchSymptomSummary({ symptomText }),
      minAnimation,
    ]).then(([result]) => {
      if (cancelled) return;
      setCards(result.cards ?? initialClinicalCards);
      setAiResult(result);
      setScreen("cards");
    });

    return () => {
      cancelled = true;
      window.clearInterval(statusTimer);
      window.clearInterval(cardTimer);
    };
    // symptomText is stable while this screen is shown (set before navigation).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);

  function startOver() {
    setScreen("welcome");
    setCards(initialClinicalCards);
    setAiResult(null);
    setEditingCard(null);
    setClarifyingAnswer("");
    setExplanation("");
    setStreamStep(0);
    setRevealedCards(0);
    setSelectedProviderId(providers[0].id);
    setSelectedDate(bookingDates[0].id);
    setSelectedSlot("");
    setLowConfidenceReturnScreen("clarify");
    setClarifyingSafetyLevel(null);
  }

  function submitSymptoms(event) {
    event?.preventDefault();
    if (!symptomText.trim()) return;
    setAiResult(null);
    setScreen("streaming");
  }

  // Urgent signals pause normal matching and route to safety guidance.
  function continueFromCards() {
    if (aiResult?.urgency?.level === "urgent_guidance") {
      openLowConfidence("cards");
      return;
    }
    setScreen("clarify");
  }

  function updateCard(cardId, nextValue) {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              value: nextValue,
              status: "confirmed",
              confidence: "Confirmed by you",
            }
          : card
      )
    );
    setEditingCard(null);
  }

  function confirmCard(cardId) {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? { ...card, status: "confirmed", confidence: "Confirmed by you" }
          : card
      )
    );
  }

  function handleClarifyingAnswer(answer, detail = "") {
    const safetyLevel = getClarifyingSafetyLevel(detail);
    setClarifyingAnswer(answer);
    setClarifyingSafetyLevel(safetyLevel);
    if (answer === "Yes" || answer === "Not sure" || safetyLevel) {
      setLowConfidenceReturnScreen("clarify");
      setScreen("lowConfidence");
      return;
    }
    setScreen("review");
  }

  function openLowConfidence(returnScreen = "clarify") {
    setLowConfidenceReturnScreen(returnScreen);
    setScreen("lowConfidence");
  }

  function renderScreen() {
    switch (screen) {
      case "welcome":
        return <WelcomeScreen onStart={() => setScreen("chat")} />;
      case "chat":
        return (
          <ChatStartScreen
            symptomText={symptomText}
            setSymptomText={setSymptomText}
            onSubmit={submitSymptoms}
          />
        );
      case "streaming":
        return <StreamingScreen streamStep={streamStep} revealedCards={revealedCards} />;
      case "cards":
        return (
          <StructuredCardsScreen
            cards={cards}
            urgency={aiResult?.urgency}
            source={aiResult?.source}
            mode={aiResult?.mode}
            onConfirm={confirmCard}
            onEdit={setEditingCard}
            onContinue={continueFromCards}
          />
        );
      case "clarify":
        return (
          <ClarifyingScreen
            question={clarifyingQuestion}
            explanation={explanation}
            setExplanation={setExplanation}
            onAnswer={handleClarifyingAnswer}
            onSkip={() => openLowConfidence("clarify")}
          />
        );
      case "review":
        return (
          <SummaryReviewScreen
            cards={cards}
            careSummary={careSummary}
            clarifyingAnswer={clarifyingAnswer}
            onEdit={setEditingCard}
            onConfirm={() => setScreen("recommend")}
          />
        );
      case "recommend":
        return <RecommendationScreen onContinue={() => setScreen("matches")} />;
      case "matches":
        return (
          <ProviderMatchesScreen
            selectedProviderId={selectedProviderId}
            onSelect={setSelectedProviderId}
            onOpenDetail={() => setScreen("detail")}
            onLowConfidence={() => openLowConfidence("matches")}
          />
        );
      case "detail":
        return (
          <ProviderDetailScreen
            provider={selectedProvider}
            onBook={() => setScreen("booking")}
            onBack={() => setScreen("matches")}
          />
        );
      case "booking":
        return (
          <BookingScreen
            provider={selectedProvider}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
            careSummary={careSummary}
            onBook={() => setScreen("confirmation")}
          />
        );
      case "confirmation":
        return (
          <ConfirmationScreen
            provider={selectedProvider}
            careSummary={careSummary}
            selectedDateInfo={selectedDateInfo}
            selectedSlotInfo={selectedSlotInfo}
            onRestart={startOver}
          />
        );
      case "lowConfidence":
        return (
          <LowConfidenceScreen
            returnScreen={lowConfidenceReturnScreen}
            clarifyingAnswer={clarifyingAnswer}
            urgencyLevel={aiResult?.urgency?.level}
            clarifyingSafetyLevel={clarifyingSafetyLevel}
            onAnswerMore={() => setScreen("clarify")}
            onStartOver={startOver}
          />
        );
      default:
        return null;
    }
  }

  return (
    <main className="page-shell">
      <section className="phone-shell" aria-label="CareMatch AI prototype">
        <TopBar
          title={currentScreenTitle}
          canGoBack={!["welcome", "confirmation"].includes(screen)}
          onBack={() => setScreen(previousScreen(screen, lowConfidenceReturnScreen))}
          progress={progress}
        />
        <div className="screen-content">{renderScreen()}</div>
      </section>

      {editingCard ? (
        <EditSheet
          card={editingCard}
          onClose={() => setEditingCard(null)}
          onSave={updateCard}
        />
      ) : null}
    </main>
  );
}

function previousScreen(currentScreen, lowConfidenceReturnScreen = "clarify") {
  const previous = {
    chat: "welcome",
    streaming: "chat",
    cards: "chat",
    clarify: "cards",
    review: "clarify",
    recommend: "review",
    matches: "recommend",
    detail: "matches",
    booking: "detail",
    lowConfidence: lowConfidenceReturnScreen,
  };

  return previous[currentScreen] ?? "welcome";
}

function getCareSummary(clarifyingAnswer) {
  if (clarifyingAnswer === "No") {
    return visitSummary.noUrgencySignals;
  }

  if (clarifyingAnswer === "Explained") {
    return visitSummary.manualContext;
  }

  return visitSummary.needsReview;
}

function getClarifyingSafetyLevel(text) {
  const normalized = text.toLowerCase();

  if (urgentClarifyingTerms.some((term) => normalized.includes(term))) {
    return "urgent_guidance";
  }

  if (reviewClarifyingTerms.some((term) => normalized.includes(term))) {
    return "needs_review";
  }

  return null;
}

function TopBar({ title, canGoBack, onBack, progress }) {
  const [statusTime, setStatusTime] = useState(() => formatStatusTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatusTime(formatStatusTime());
    }, 30000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="top-bar">
      <div className="status-row" aria-hidden="true">
        <span>{statusTime}</span>
        <span className="signal-mark">CareMatch</span>
      </div>
      <div className="nav-row">
        {canGoBack ? (
          <button className="icon-button" type="button" onClick={onBack} aria-label="Go back">
            <ArrowLeft size={18} />
          </button>
        ) : (
          <div className="brand-mark" aria-hidden="true">
            <HeartPulse size={18} />
          </div>
        )}
        <strong>{title}</strong>
        <div className="privacy-chip">
          <ShieldCheck size={14} />
          Private
        </div>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}

function formatStatusTime(date = new Date()) {
  const hour = date.getHours() % 12 || 12;
  const minute = String(date.getMinutes()).padStart(2, "0");

  return `${hour}:${minute}`;
}

function WelcomeScreen({ onStart }) {
  return (
    <ScreenStack>
      <div className="welcome-visual" aria-hidden="true">
        <div className="care-signal">
          <HeartPulse size={30} />
        </div>
        <div className="floating-note note-left">
          <ClipboardCheck size={17} />
          <span>Summary ready</span>
        </div>
        <div className="floating-note note-right">
          <SearchCheck size={17} />
          <span>3 provider matches</span>
        </div>
      </div>

      <section className="hero-copy">
        <p className="eyebrow">AI care routing</p>
        <h1>Find the right care faster.</h1>
        <p>
          Describe what you are experiencing, and CareMatch will help organize your
          symptoms and guide you toward the right provider.
        </p>
      </section>

      <EmergencyNotice />

      <button className="primary-button" type="button" onClick={onStart}>
        Start care intake
        <ChevronRight size={18} />
      </button>
    </ScreenStack>
  );
}

function ChatStartScreen({ symptomText, setSymptomText, onSubmit }) {
  return (
    <ScreenStack>
      <ChatBubble tone="assistant">
        <Sparkles size={16} />
        <span>
          Tell me what has been bothering you. I will organize the details before
          suggesting a care direction.
        </span>
      </ChatBubble>

      <div className="prompt-grid" aria-label="Suggested prompts">
        {promptChips.map((chip) => (
          <button
            className="prompt-chip"
            type="button"
            key={chip}
            onClick={() => setSymptomText(`${chip}.`)}
          >
            {chip}
          </button>
        ))}
      </div>

      <form className="composer" onSubmit={onSubmit}>
        <label htmlFor="symptom-input">Describe symptoms</label>
        <textarea
          id="symptom-input"
          value={symptomText}
          onChange={(event) => setSymptomText(event.target.value)}
          rows={5}
        />
        <div className="composer-actions">
          <div className="composer-tools">
            <button type="button" className="icon-button" aria-label="Attach file">
              <Paperclip size={17} />
            </button>
            <button type="button" className="icon-button" aria-label="Use voice input">
              <Mic size={17} />
            </button>
          </div>
          <button className="primary-button compact" type="submit">
            Send
            <Send size={16} />
          </button>
        </div>
      </form>

      <TrustStrip />
    </ScreenStack>
  );
}

function StreamingScreen({ streamStep, revealedCards }) {
  const visibleCards = loadingPreviewCards.slice(0, revealedCards);
  const activeStep = loadingSteps[streamStep] ?? loadingSteps[loadingSteps.length - 1];

  return (
    <ScreenStack>
      <section className="loading-panel" aria-live="polite" aria-label="Preparing care summary">
        <div className="loading-panel-header">
          <div className="ai-status-icon">
            <Activity size={22} />
          </div>
          <div>
            <p className="eyebrow">Preparing summary</p>
            <h2>{activeStep.label}</h2>
          </div>
        </div>

        <ol className="loading-checklist">
          {loadingSteps.map((step, index) => {
            const state =
              index < streamStep ? "complete" : index === streamStep ? "active" : "pending";
            const StepIcon = state === "complete" ? CheckCircle2 : step.icon;

            return (
              <li
                className={`loading-step ${state}`}
                key={step.id}
                aria-current={state === "active" ? "step" : undefined}
              >
                <span className="loading-step-icon" aria-hidden="true">
                  <StepIcon size={16} />
                </span>
                <span>
                  <strong>{step.label}</strong>
                  <small>{step.detail}</small>
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      <ChatBubble tone="assistant">
        <MessageCircle size={16} />
        <span>
          I am turning the message into a short, editable care summary for your
          review.
        </span>
      </ChatBubble>

      <div className="summary-preview-header">
        <span>Editable card preview</span>
        <strong>
          {visibleCards.length}/{loadingPreviewCards.length}
        </strong>
      </div>

      <div className="loading-card-list">
        {visibleCards.map((label) => (
          <article className="loading-summary-card" key={label}>
            <span aria-hidden="true" />
            <strong>{label}</strong>
            <small>Preparing editable detail</small>
          </article>
        ))}
      </div>
    </ScreenStack>
  );
}

function StructuredCardsScreen({
  cards,
  urgency,
  source = "mock",
  mode = "mock",
  onConfirm,
  onEdit,
  onContinue,
}) {
  const isUrgent = urgency?.level === "urgent_guidance";
  const isFallback = mode !== "real";

  return (
    <ScreenStack>
      <div className={`summary-heading-row ${isUrgent ? "urgent" : ""}`}>
        <SectionHeader
          eyebrow={isUrgent ? "Safety review" : "Structured summary"}
          title={
            isUrgent
              ? "Review safety guidance before matching."
              : "Confirm what CareMatch understood."
          }
          copy={
            isUrgent
              ? "CareMatch pauses provider matching when symptoms may need prompt attention."
              : "These details stay editable before provider matching."
          }
        />
        <SourceStatusChip source={source} mode={mode} />
      </div>

      {isUrgent ? (
        <>
          <UrgentSummaryPause urgency={urgency} />
          <button className="primary-button urgent" type="button" onClick={onContinue}>
            <AlertTriangle size={18} />
            Go to safety guidance
            <ChevronRight size={18} />
          </button>
        </>
      ) : (
        <>
          {isFallback ? <DemoStatus mode={mode} /> : null}
          {urgency && urgency.level !== "none" ? <UrgencyBanner urgency={urgency} /> : null}
          <SummaryStatusStrip cards={cards} />

          <div className="clinical-card-list">
            {cards.map((card) => (
              <ClinicalCard
                key={card.id}
                card={card}
                onConfirm={() => onConfirm(card.id)}
                onEdit={() => onEdit(card)}
              />
            ))}
          </div>

          <button className="primary-button" type="button" onClick={onContinue}>
            Continue
            <ChevronRight size={18} />
          </button>
        </>
      )}
    </ScreenStack>
  );
}

function ClarifyingScreen({ question, explanation, setExplanation, onAnswer, onSkip }) {
  const answers = [
    { label: "Yes", tone: "review", icon: AlertTriangle },
    { label: "No", tone: "safe", icon: CheckCircle2 },
    { label: "Not sure", tone: "unsure", icon: Info },
  ];

  return (
    <ScreenStack>
      <div className="question-card">
        <div className="question-icon">
          <Stethoscope size={21} />
        </div>
        <p className="eyebrow">Clarifying question</p>
        <h2>{question}</h2>
      </div>

      <div className="answer-grid">
        {answers.map((answer) => {
          const AnswerIcon = answer.icon;

          return (
          <button
            className={`answer-button ${answer.tone}`}
            type="button"
            key={answer.label}
            onClick={() => onAnswer(answer.label)}
          >
            <AnswerIcon size={16} />
            <span>{answer.label}</span>
          </button>
          );
        })}
      </div>

      <div className="composer small">
        <label htmlFor="clarifying-input">Prefer to explain</label>
        <textarea
          id="clarifying-input"
          value={explanation}
          onChange={(event) => setExplanation(event.target.value)}
          rows={3}
          placeholder="Add context in your own words"
        />
        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            const trimmedExplanation = explanation.trim();
            onAnswer(trimmedExplanation ? "Explained" : "No", trimmedExplanation);
          }}
        >
          Save explanation
        </button>
      </div>

      <button className="text-button" type="button" onClick={onSkip}>
        Skip for now
      </button>
    </ScreenStack>
  );
}

function SummaryReviewScreen({ cards, careSummary, clarifyingAnswer, onEdit, onConfirm }) {
  return (
    <ScreenStack>
      <SectionHeader
        eyebrow="Patient control"
        title="Review your summary before matching."
        copy="CareMatch uses confirmed information to suggest provider types."
      />

      <div className="summary-panel">
        <div className="summary-panel-header">
          <ClipboardCheck size={18} />
          <strong>AI-generated summary</strong>
        </div>
        <p>{careSummary}</p>
        <span className="metadata">Clarifying answer: {clarifyingAnswer || "No"}</span>
      </div>

      <div className="mini-card-grid">
        {cards.slice(0, 4).map((card) => {
          const statusMeta = clinicalCardStatusMeta[card.status] ?? clinicalCardStatusMeta.review;
          const StatusIcon = statusMeta.icon;

          return (
            <button
              className={`mini-card ${card.status}`}
              type="button"
              key={card.id}
              onClick={() => onEdit(card)}
              aria-label={`Edit ${card.label}: ${card.value}`}
            >
              <span className="mini-card-status">
                <StatusIcon size={13} />
                {statusMeta.label}
              </span>
              <span>{card.label}</span>
              <strong>{card.value}</strong>
            </button>
          );
        })}
      </div>

      <SafetyNote />

      <button className="primary-button" type="button" onClick={onConfirm}>
        Confirm summary
        <CheckCircle2 size={18} />
      </button>
    </ScreenStack>
  );
}

function RecommendationScreen({ onContinue }) {
  return (
    <ScreenStack>
      <SectionHeader
        eyebrow="Recommended starting point"
        title="Primary Care or Gastroenterology may be appropriate."
        copy="A clinician can review the full symptom picture and decide whether a specialist visit is needed."
      />

      <div className="recommendation-card">
        <div className="recommendation-row">
          <div className="care-type-icon">
            <UserRound size={20} />
          </div>
          <div>
            <span>First option</span>
            <strong>Primary Care</strong>
          </div>
        </div>
        <div className="recommendation-row">
          <div className="care-type-icon teal">
            <Stethoscope size={20} />
          </div>
          <div>
            <span>Specialist option</span>
            <strong>Gastroenterology</strong>
          </div>
        </div>
      </div>

      <div className="reasoning-panel">
        <h3>Why this direction</h3>
        <p>
          Your symptoms may need a general evaluation first, with possible referral
          to a digestive health specialist.
        </p>
      </div>

      <SafetyNote />

      <button className="primary-button" type="button" onClick={onContinue}>
        See provider matches
        <ChevronRight size={18} />
      </button>
    </ScreenStack>
  );
}

function ProviderMatchesScreen({ selectedProviderId, onSelect, onOpenDetail, onLowConfidence }) {
  return (
    <ScreenStack>
      <ChatBubble tone="assistant">
        <Sparkles size={16} />
        <span>
          I found providers who match the confirmed summary, insurance, distance,
          and near-term availability.
        </span>
      </ChatBubble>

      <div className="provider-list">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            selected={provider.id === selectedProviderId}
            onSelect={() => onSelect(provider.id)}
          />
        ))}
      </div>

      <div className="split-actions">
        <button className="secondary-button" type="button" onClick={onLowConfidence}>
          More review
        </button>
        <button className="primary-button" type="button" onClick={onOpenDetail}>
          View match
          <ChevronRight size={18} />
        </button>
      </div>
    </ScreenStack>
  );
}

function ProviderDetailScreen({ provider, onBook, onBack }) {
  return (
    <ScreenStack>
      <button className="text-button left" type="button" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to matches
      </button>

      <section className="provider-detail">
        <ProviderAvatar provider={provider} large />
        <div>
          <p className="eyebrow">{provider.specialty}</p>
          <h1>{provider.name}</h1>
          <div className="provider-meta-row">
            <span>
              <Star size={14} />
              {provider.rating}
            </span>
            <span>
              <MapPin size={14} />
              {provider.distance}
            </span>
          </div>
        </div>
      </section>

      <div className="detail-list">
        <InfoRow icon={<ShieldCheck size={18} />} label="Insurance" value={provider.insurance} />
        <InfoRow icon={<Clock3 size={18} />} label="Next available" value={provider.availability} />
        <InfoRow icon={<MapPin size={18} />} label="Location" value={provider.location} />
        <InfoRow icon={<Activity size={18} />} label="Clinical focus" value={provider.focus} />
      </div>

      <div className="reasoning-panel">
        <h3>Why this match</h3>
        <p>{provider.matchReason}</p>
      </div>

      <button className="primary-button" type="button" onClick={onBook}>
        Book appointment
        <Calendar size={18} />
      </button>
    </ScreenStack>
  );
}

function BookingScreen({
  provider,
  selectedDate,
  setSelectedDate,
  selectedSlot,
  setSelectedSlot,
  careSummary,
  onBook,
}) {
  return (
    <ScreenStack>
      <SectionHeader
        eyebrow={provider.name}
        title="Choose a visit time."
        copy="Your confirmed care summary will be attached for review."
      />

      <div className="date-row" aria-label="Appointment dates">
        {bookingDates.map((date) => (
          <button
            type="button"
            key={date.id}
            className={`date-button ${selectedDate === date.id ? "selected" : ""}`}
            aria-pressed={selectedDate === date.id}
            onClick={() => setSelectedDate(date.id)}
          >
            <span>{date.day}</span>
            <strong>{date.date}</strong>
            <small>{date.label}</small>
          </button>
        ))}
      </div>

      <div className="slot-grid" aria-label="Appointment times">
        {bookingSlots.map((slot) => (
          <button
            type="button"
            key={slot.id}
            disabled={!slot.available}
            className={`slot-button ${selectedSlot === slot.id ? "selected" : ""}`}
            aria-pressed={selectedSlot === slot.id}
            onClick={() => setSelectedSlot(slot.id)}
          >
            {slot.time}
          </button>
        ))}
      </div>

      <div className="visit-card">
        <InfoRow icon={<Stethoscope size={18} />} label="Appointment type" value="In-person consultation" />
        <InfoRow icon={<ShieldCheck size={18} />} label="Insurance" value={provider.insurance} />
        <InfoRow icon={<ClipboardCheck size={18} />} label="Reason for visit" value={careSummary} />
      </div>

      <button
        className="primary-button"
        type="button"
        disabled={!selectedSlot}
        onClick={onBook}
      >
        Book appointment
        <CheckCircle2 size={18} />
      </button>
    </ScreenStack>
  );
}

function ConfirmationScreen({
  provider,
  careSummary,
  selectedDateInfo,
  selectedSlotInfo,
  onRestart,
}) {
  const dateLine = `${selectedDateInfo.label}, ${selectedDateInfo.day} ${selectedDateInfo.date}`;

  return (
    <ScreenStack>
      <div className="confirmation-hero">
        <div className="success-ring">
          <CheckCircle2 size={34} />
        </div>
        <p className="eyebrow">Appointment booked</p>
        <h1>Your visit is confirmed.</h1>
        <p>
          {provider.name} will see you {selectedDateInfo.label.toLowerCase()} at{" "}
          {selectedSlotInfo.time}.
        </p>
      </div>

      <div className="detail-list">
        <InfoRow
          icon={<Calendar size={18} />}
          label="Date and time"
          value={`${dateLine}, ${selectedSlotInfo.time}`}
        />
        <InfoRow icon={<MapPin size={18} />} label="Location" value={provider.location} />
        <InfoRow icon={<ClipboardCheck size={18} />} label="What to bring" value="Photo ID, insurance card, medication list" />
      </div>

      <div className="summary-panel">
        <div className="summary-panel-header">
          <ClipboardCheck size={18} />
          <strong>Summary to discuss with your provider</strong>
        </div>
        <p>{careSummary}</p>
      </div>

      <div className="split-actions">
        <button className="secondary-button" type="button">
          Add to calendar
        </button>
        <button className="primary-button" type="button" onClick={onRestart}>
          Start new intake
        </button>
      </div>
    </ScreenStack>
  );
}

function LowConfidenceScreen({
  returnScreen,
  clarifyingAnswer,
  urgencyLevel,
  clarifyingSafetyLevel,
  onAnswerMore,
  onStartOver,
}) {
  const reachedFromMatches = returnScreen === "matches";
  const hasUrgencySignal =
    urgencyLevel === "urgent_guidance" ||
    clarifyingSafetyLevel === "urgent_guidance" ||
    clarifyingAnswer === "Yes";

  return (
    <ScreenStack>
      <div className={`warning-hero ${hasUrgencySignal ? "urgent" : ""}`}>
        <AlertTriangle size={28} />
        <p className="eyebrow">
          {hasUrgencySignal
            ? "Safety guidance"
            : reachedFromMatches
              ? "Human review option"
              : "Low confidence"}
        </p>
        <h1>
          {hasUrgencySignal
            ? "CareMatch will pause provider matching for now."
            : reachedFromMatches
            ? "A coordinator can review this before you choose a provider."
            : "I need a little more information before suggesting a provider confidently."}
        </h1>
        <p>
          {hasUrgencySignal
            ? "Some details may need prompt attention. If symptoms are severe or worsening, contact urgent care or emergency services."
            : reachedFromMatches
            ? "This helps confirm the care route when important details are missing or uncertain."
            : "Please answer a few more questions, or contact urgent care if symptoms are severe."}
        </p>
      </div>

      <div className={`missing-list ${hasUrgencySignal ? "urgent" : ""}`}>
        <InfoRow icon={<Info size={18} />} label="Missing" value="Whether pain is severe or worsening" />
        <InfoRow icon={<Info size={18} />} label="Missing" value="Fever, vomiting, or blood in stool" />
        <InfoRow icon={<Info size={18} />} label="Missing" value="Recent travel or new medication" />
        {reachedFromMatches ? (
          <InfoRow
            icon={<UserRound size={18} />}
            label="Next step"
            value="Request care coordinator review before booking"
          />
        ) : null}
      </div>

      <EmergencyNotice />

      <div className="split-actions">
        <button className="secondary-button" type="button" onClick={onStartOver}>
          Start over
        </button>
        <button
          className={`primary-button ${hasUrgencySignal ? "urgent" : ""}`}
          type="button"
          onClick={onAnswerMore}
        >
          {reachedFromMatches ? "Review answers" : "Answer more"}
          <ChevronRight size={18} />
        </button>
      </div>
    </ScreenStack>
  );
}

function SummaryStatusStrip({ cards }) {
  const counts = cards.reduce(
    (currentCounts, card) => ({
      ...currentCounts,
      [card.status]: (currentCounts[card.status] ?? 0) + 1,
    }),
    { confirmed: 0, review: 0, missing: 0 }
  );

  const items = [
    { id: "confirmed", label: "Confirmed", value: counts.confirmed, icon: CheckCircle2 },
    { id: "review", label: "Review", value: counts.review, icon: Clock3 },
    { id: "missing", label: "Missing", value: counts.missing, icon: AlertTriangle },
  ];

  return (
    <div className="summary-status-strip" aria-label="Summary card status">
      {items.map((item) => {
        const ItemIcon = item.icon;

        return (
          <span className={item.id} key={item.id}>
            <ItemIcon size={15} />
            <strong>{item.value}</strong>
            {item.label}
          </span>
        );
      })}
    </div>
  );
}

function ClinicalCard({ card, readOnly = false, onConfirm, onEdit }) {
  const statusClass = card.status === "missing" ? "warning" : card.status;
  const statusMeta = clinicalCardStatusMeta[card.status] ?? clinicalCardStatusMeta.review;
  const StatusIcon = statusMeta.icon;

  return (
    <article className={`clinical-card ${statusClass}`}>
      <div className="clinical-card-main">
        <div className={`clinical-status-icon ${card.status}`} aria-hidden="true">
          <StatusIcon size={17} />
        </div>
        <div>
          <span className="card-label">{card.label}</span>
          <strong>{card.value}</strong>
          <p>{card.detail}</p>
        </div>
        <ConfidenceBadge label={card.confidence} status={card.status} />
      </div>
      {!readOnly ? (
        <div className="card-actions">
          <button
            className="ghost-button"
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${card.label}`}
          >
            <Pencil size={15} />
            Edit
          </button>
          <button
            className="ghost-button"
            type="button"
            onClick={onConfirm}
            aria-label={`Confirm ${card.label}`}
          >
            <CheckCircle2 size={15} />
            Confirm
          </button>
        </div>
      ) : null}
    </article>
  );
}

function UrgentSummaryPause({ urgency }) {
  const signals = urgency?.signals?.length ? urgency.signals : ["Safety details need review"];

  return (
    <section className="urgent-pause-panel" aria-label="Safety review required">
      <div className="urgent-pause-icon" aria-hidden="true">
        <AlertTriangle size={22} />
      </div>
      <div>
        <p className="eyebrow">Matching paused</p>
        <h2>This intake will not continue to provider matching yet.</h2>
        <p>
          CareMatch found details that may need prompt attention. Review safety
          guidance before continuing with normal care routing.
        </p>
      </div>

      <div className="urgent-signal-list" aria-label="Safety signals to review">
        {signals.map((signal) => (
          <span key={signal}>
            <AlertTriangle size={14} />
            {signal}
          </span>
        ))}
      </div>
    </section>
  );
}

function ProviderCard({ provider, selected, onSelect }) {
  return (
    <button
      className={`provider-card ${selected ? "selected" : ""}`}
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <ProviderAvatar provider={provider} />
      <div className="provider-card-body">
        <div className="provider-title-row">
          <div>
            <strong>{provider.name}</strong>
            <span>{provider.specialty}</span>
          </div>
          <span className="rating">
            <Star size={13} />
            {provider.rating}
          </span>
        </div>
        <div className="provider-facts">
          <span>
            <ShieldCheck size={13} />
            {provider.insurance}
          </span>
          <span>
            <Clock3 size={13} />
            {provider.availability}
          </span>
          <span>
            <MapPin size={13} />
            {provider.distance}
          </span>
        </div>
      </div>
    </button>
  );
}

function ProviderAvatar({ provider, large = false }) {
  return (
    <div className={`provider-avatar ${provider.avatarTone} ${large ? "large" : ""}`} aria-hidden="true">
      {provider.initials}
    </div>
  );
}

function EditSheet({ card, onClose, onSave }) {
  const [value, setValue] = useState(card.value);
  const textAreaRef = useRef(null);

  useEffect(() => {
    textAreaRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label={`Edit ${card.label}`}>
      <section className="edit-sheet">
        <div className="sheet-header">
          <div>
            <p className="eyebrow">Edit clinical card</p>
            <h2>{card.label}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <label htmlFor="card-edit-value">Confirmed detail</label>
        <textarea
          id="card-edit-value"
          ref={textAreaRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          rows={4}
        />
        <button
          className="primary-button"
          type="button"
          disabled={!value.trim()}
          onClick={() => onSave(card.id, value.trim())}
        >
          Save detail
          <CheckCircle2 size={18} />
        </button>
      </section>
    </div>
  );
}

function ScreenStack({ children }) {
  return <div className="screen-stack">{children}</div>;
}

function SectionHeader({ eyebrow, title, copy }) {
  return (
    <section className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {copy ? <p>{copy}</p> : null}
    </section>
  );
}

function ChatBubble({ children, tone }) {
  return <div className={`chat-bubble ${tone}`}>{children}</div>;
}

function ConfidenceBadge({ label, status }) {
  const statusMeta = clinicalCardStatusMeta[status] ?? clinicalCardStatusMeta.review;
  const StatusIcon = statusMeta.icon;

  return (
    <span className={`confidence-badge ${status}`}>
      <StatusIcon size={12} />
      {label}
    </span>
  );
}

function SourceStatusChip({ source, mode }) {
  const isReal = mode === "real";
  const statusLabel =
    mode === "real" ? "Live AI" : mode === "fallback" ? "Fallback summary" : "Demo summary";
  const sourceLabel = formatSourceLabel(source);
  const StatusIcon = isReal ? ShieldCheck : Sparkles;

  return (
    <div className={`source-status-chip ${mode}`} aria-label={`${statusLabel}, ${sourceLabel}`}>
      <StatusIcon size={14} />
      <span>{statusLabel}</span>
      <small>{sourceLabel}</small>
    </div>
  );
}

function formatSourceLabel(source = "mock") {
  const labels = {
    mock: "Mock",
    openai: "OpenAI",
    xai: "xAI",
    anthropic: "Anthropic",
    gemini: "Gemini",
    deepseek: "DeepSeek",
    qwen: "Qwen",
  };

  return labels[source] ?? source;
}

function DemoStatus({ mode }) {
  const message =
    mode === "fallback"
      ? "A fallback summary is ready for review and can be edited before matching."
      : "A demo summary is ready for review and can be edited before matching.";

  return (
    <div className="demo-status">
      <Sparkles size={15} />
      <span>{message}</span>
    </div>
  );
}

function UrgencyBanner({ urgency }) {
  const urgent = urgency.level === "urgent_guidance";
  const title = urgent ? "Provider matching is paused" : "Clinician review recommended";

  return (
    <div className={`urgency-banner ${urgent ? "urgent" : "review"}`}>
      <AlertTriangle size={17} />
      <div>
        <strong>{title}</strong>
        <span>{urgency.message}</span>
        {urgency.signals?.length ? (
          <small>Signals to review: {urgency.signals.join(", ")}</small>
        ) : null}
      </div>
    </div>
  );
}

function TrustStrip() {
  return (
    <div className="trust-strip">
      <ShieldCheck size={16} />
      <span>Your summary is reviewed before it is used for matching.</span>
    </div>
  );
}

function SafetyNote() {
  return (
    <div className="safety-note">
      <Info size={16} />
      <span>This is information to discuss with a clinician, not a diagnosis.</span>
    </div>
  );
}

function EmergencyNotice() {
  return (
    <div className="emergency-notice">
      <AlertTriangle size={17} />
      <span>
        If you are experiencing chest pain, trouble breathing, severe bleeding, or a
        medical emergency, call emergency services immediately.
      </span>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="info-row">
      <div className="info-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export default App;
