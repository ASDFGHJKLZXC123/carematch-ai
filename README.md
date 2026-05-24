# CareMatch AI

## Recommended GitHub Repository Name

`carematch-ai`

## GitHub Description

AI-assisted care-routing prototype that turns free-text symptoms into editable clinical summaries, safety-aware guidance, provider matches, and a booking flow.

## Project Overview

CareMatch AI is a mobile-first healthcare routing prototype. It lets a patient describe symptoms in natural language, organizes the intake into structured review cards, checks for safety signals, recommends a care direction, shows matched providers, and walks the user through appointment booking.

The project is designed as a human-in-the-loop AI workflow. The AI helps structure and route information, but the user reviews the summary before it affects provider matching. The app is not a diagnosis tool and does not replace clinician review.

## What The Current Build Can Do

- Collect a patient's free-text symptom description.
- Provide suggested symptom prompts for faster intake.
- Show a staged "AI is preparing summary" loading flow.
- Call a local Express API for symptom summary generation.
- Use a live LLM provider when API keys are configured.
- Fall back to deterministic mock data when no provider is configured or a provider fails.
- Validate AI output with strict schemas before showing it in the UI.
- Convert symptom intake into editable clinical cards.
- Mark summary cards as confirmed, needs review, or missing detail.
- Let the user edit and confirm card details before matching.
- Show whether the summary came from demo, fallback, or live AI output.
- Ask a clarifying safety-oriented question.
- Detect urgent safety signals such as chest pain, trouble breathing, severe bleeding, fainting, or vomiting blood.
- Pause provider matching when urgent guidance is needed.
- Show safety guidance and missing-detail review screens.
- Generate a patient-facing summary for review.
- Recommend a starting care direction, such as Primary Care or Gastroenterology.
- Display provider matches with specialty, location, insurance, availability, rating, and match reason.
- Show a provider detail page.
- Let the user choose an appointment date and time.
- Show a booking confirmation screen with visit details and the summary to discuss with the provider.

## Current User Flow

1. User starts a care intake.
2. User describes symptoms in plain language.
3. App sends the intake to the backend summary endpoint.
4. Backend returns structured summary data from a live LLM or mock fallback.
5. User reviews editable clinical cards.
6. User answers a clarifying safety question.
7. App either pauses for safety guidance or continues to matching.
8. User reviews the care direction.
9. User selects a matched provider.
10. User books an appointment.
11. App shows a confirmation and visit summary.

## Backend And AI Behavior

The backend exposes:

- `GET /api/health`
- `POST /api/ai/symptom-summary`

The summary endpoint accepts symptom text and optional patient context. It validates input, resolves an available AI provider, requests structured output, validates the response, applies safety checks, and returns a normalized payload for the frontend.

Supported provider sources in the current code:

- OpenAI
- xAI / Grok
- Anthropic Claude
- Google Gemini
- DeepSeek
- Qwen
- Mock fallback

If no API key is configured, the prototype still works through mock mode. If a live provider errors, times out, returns invalid data, or uses unsafe diagnostic wording, the server falls back to mock output.

## Safety Boundary

CareMatch AI is built for symptom organization, care routing, provider discovery, booking assistance, and visit preparation. It should not be presented as a diagnosis app.

The current safety layer:

- Avoids diagnostic conclusions.
- Uses clinician-review language.
- Flags urgent safety terms.
- Pauses matching for urgent guidance.
- Adds emergency guidance for potentially severe symptoms.
- Keeps generated summaries editable and reviewable by the user.

## Tech Stack

- React
- Vite
- Express
- Zod
- Lucide React
- OpenAI SDK
- Multi-provider LLM adapter pattern

## Run Locally

Install dependencies:

```bash
npm install
```

Start the frontend and backend together:

```bash
npm run dev
```

Start only the frontend:

```bash
npm run dev:web
```

Start only the backend:

```bash
npm run server
```

Create a production build:

```bash
npm run build
```

## Optional Environment Variables

Use mock mode explicitly:

```bash
LLM_PROVIDER=mock
```

Use a live provider by setting `LLM_PROVIDER` and the matching API key, for example:

```bash
LLM_PROVIDER=openai
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-4o-mini
```

Other supported provider values include `xai`, `anthropic`, `gemini`, `deepseek`, and `qwen`.

## Demo Inputs

Non-urgent demo:

```text
I've had stomach pain for 3 days and feel tired and nauseous.
```

Urgent safety demo:

```text
I have chest pain and trouble breathing.
```

## Current Limitations

- Provider data is currently mock/demo data.
- Booking is a frontend prototype and does not create a real appointment.
- Insurance, location, and availability matching are simulated.
- The app needs real provider directory, scheduling, authentication, and compliance work before production use.
- This is not a medical device or diagnostic system.
