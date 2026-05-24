# CareMatch AI

## Short GitHub Description

AI-assisted care-routing prototype that turns free-text symptoms into an editable clinical summary, safety guidance, and provider match flow.

## Repository Tagline

Symptom intake, structured summary review, safety-aware routing, and provider booking in one polished React prototype.

## Project Overview

CareMatch AI is a frontend-focused healthcare routing prototype. It lets a patient describe symptoms in plain language, organizes that intake into structured cards, pauses matching when urgent signals are detected, and guides the user through provider recommendation, provider detail, booking, and confirmation screens.

The app is designed as a mobile-first care intake experience. The interface uses a fixed phone-sized shell so every page shares the same visual resolution while content scrolls inside the app frame.

## What The Frontend Does

- Collects a free-text symptom description.
- Shows a staged loading checklist while the summary is prepared.
- Displays a source/status chip for live, fallback, or demo AI output.
- Converts symptom details into editable clinical cards.
- Surfaces card states clearly: confirmed, needs review, and missing detail.
- Shows a compact summary status strip before card review.
- Detects urgent guidance responses and pauses provider matching.
- Replaces normal cards with a safety-focused pause panel for urgent inputs.
- Guides non-urgent users through clarification, summary review, care direction, provider matches, provider detail, booking, and confirmation.
- Keeps every page in one consistent app frame size.

## LLM Role

The LLM does not render or control the interface. It only supports the symptom-summary step by returning structured data through the backend:

- summary text
- clarifying question
- editable clinical cards
- urgency level and signals
- response source and mode

If no live provider is configured, the app uses a mock/fallback result so the prototype remains fully usable.

## Frontend Polish Completed

### Loading And Summary

- Replaced the spinner-style loading panel with a staged checklist.
- Added neutral loading placeholders so mock clinical details do not appear before the API response.
- Added source/mode chips for demo, fallback, and live AI output.
- Added status icons and color treatment to clinical cards.
- Added summary counts for confirmed, review, and missing details.

### Safety And Urgent Flow

- Made urgent routing visually distinct with a safety review header.
- Added a red safety call-to-action.
- Removed regular clinical cards from urgent summaries.
- Added a focused matching-paused panel with detected safety signals.
- Preserved routing behavior so urgent guidance pauses provider matching.

### Remaining App Screens

- Polished clarifying-question answer buttons with clearer visual states.
- Improved mini summary cards with status badges.
- Strengthened safety guidance styling.
- Kept provider matching, detail, booking, and confirmation flows consistent with the app frame and visual system.

### Layout Consistency

- Changed the app shell from content-sized behavior to fixed viewport sizing.
- Ensured `.screen-content` is the scroll container.
- Verified mobile and desktop shell dimensions remain constant across screens.

## Tech Stack

- React
- Vite
- Express backend
- Local API endpoint for symptom summary
- Lucide React icons
- Playwright smoke checks

## Run Locally

```bash
npm install
npm run dev
```

Frontend-only development server used during polish:

```bash
npm run dev:web -- --host 127.0.0.1 --port 5188 --strictPort
```

Production build:

```bash
npm run build
```

## Suggested Demo Path

1. Start the intake.
2. Submit the default stomach-pain prompt.
3. Review the staged loading checklist.
4. Confirm/edit structured summary cards.
5. Answer the clarifying question.
6. Review the patient summary.
7. Continue through care direction and provider matches.
8. Open a provider detail page.
9. Book a visit and view confirmation.

Urgent-path demo input:

```text
I have chest pain and trouble breathing.
```

This should show the safety review screen, matching-paused panel, detected safety signals, and safety guidance routing.

## Safety Note

CareMatch AI is a prototype for care-routing workflows. It is not a diagnostic tool and does not replace clinician review, urgent care, or emergency services.

## Suggested Repository Names

- `carematch-ai`
- `ai-care-routing-prototype`
- `symptom-to-provider-router`
- `carematch-intake-ui`

## Suggested GitHub Description

Mobile-first React prototype for AI-assisted symptom intake, editable clinical summaries, safety-aware routing, and provider booking.
