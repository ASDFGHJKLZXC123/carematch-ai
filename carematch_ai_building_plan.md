# CareMatch AI — Detailed Building Plan

**Project type:** Product design case study / Figma-first prototype  
**Target role:** Product Designer Intern — AI healthcare, mobile UX, generative UI, design systems  
**Recommended timeline:** 10 days  
**Primary output:** Portfolio-ready case study + high-fidelity clickable prototype  
**Build priority:** Design-first, not engineering-first

---

## 0. Why This Project Exists

Your existing projects already show strong technical range across mobile, AI, booking workflows, and full-stack implementation. For this Pear Care-style Product Designer Intern role, the main missing signal is not another backend or coding project. The missing signal is a polished product-design case study that proves you can design the patient-facing surface of a complex AI healthcare workflow.

This project is designed to fill that gap.

The goal is to show that you can:

- Turn messy, unstructured patient input into a clear mobile experience.
- Design AI interactions beyond a traditional chatbot.
- Use structured clinical cards, confirmation states, and provider-matching modules.
- Build a premium, trustworthy healthcare visual language.
- Create a reusable mobile design system.
- Explain design decisions, tradeoffs, motion, and engineering handoff clearly.

---

## 1. Project Name and Positioning

### Recommended project name

```text
CareMatch AI — AI Patient Triage & Provider Booking Mobile Experience
```

### Alternative names

```text
PearFlow — Generative AI Healthcare Booking Experience
CareRoute AI — Patient Intake & Specialist Matching Experience
MedMatch AI — Symptom-to-Specialist Mobile Workflow
```

### Recommended one-line description

```text
A mobile AI healthcare experience that transforms unstructured patient symptoms into structured clinical cards, specialist recommendations, and booking actions inside a conversational interface.
```

### Your role

```text
Product Designer / AI UX Designer
```

### Scope

```text
Mobile UX
AI interaction design
Generative UI concepts
Design system
High-fidelity prototyping
Motion and micro-interaction specification
Healthcare workflow design
Engineering handoff thinking
```

---

## 2. Product Concept

### User problem

Patients often describe symptoms in messy, emotional, incomplete language. A normal provider directory forces them to choose a specialist before they understand what type of care they may need. A basic chatbot can provide long text, but healthcare workflows require structure, confirmation, trust, and a clear path to action.

### Product solution

CareMatch AI lets a patient describe symptoms naturally. The AI organizes that free-text input into structured clinical cards, asks clarifying questions, recommends relevant provider types, shows matched specialists, and helps the patient book an appointment.

### Important product boundary

Do **not** frame this as a diagnosis app.

Use this framing:

```text
Symptom organization
Provider discovery
Care routing
Booking assistance
Visit preparation
```

Avoid this framing:

```text
AI diagnosis
Disease detection
Replacing doctors
Determining exact medical conditions
```

Use safe product language:

```text
Recommended starting point
Possible care direction
Information to discuss with a clinician
AI-generated summary for review
Seek urgent care if symptoms are severe
```

---

## 3. Target Users

### Primary user

```text
A patient who has symptoms, feels uncertain, and wants to find the right specialist without searching through confusing provider directories.
```

### Example persona

```text
Name: Maya
Age: 29
Situation: Has recurring stomach pain and fatigue.
Pain point: Does not know whether to search for primary care, gastroenterology, urgent care, or another specialist.
Goal: Understand what information matters and book the right appointment quickly.
Concern: Wants the app to feel trustworthy, private, and not overly robotic.
```

### Secondary user

```text
Provider office / care coordinator
```

The provider side benefits because they receive a structured patient summary instead of messy free-text notes.

---

## 4. Existing Projects to Reuse as Evidence

This case study should connect naturally to your existing project experience.

### NoteMind

Reuse the idea of:

```text
Mobile AI interaction
Streaming AI responses
Persistent user-generated content
AI-generated structured output
```

How to mention it in the case study:

```text
My previous mobile AI work helped me think about streaming feedback, AI response states, and how users review generated content.
```

### AIHL Secure Service Booking Platform

Reuse the idea of:

```text
Booking workflows
Service discovery
Confirmation states
Mobile service experience
Role-based flows
```

How to mention it:

```text
My booking-platform experience helped me simplify a multi-step service workflow into a mobile-first scheduling experience.
```

### AI Inbox Copilot

Reuse the idea of:

```text
Human-in-the-loop AI
Generated content review
Editable AI output
User control over AI suggestions
```

How to mention it:

```text
My AI inbox project influenced the review-and-confirm pattern used before AI-generated clinical information affects provider matching.
```

### AI Assistant Across Websites

Reuse the idea of:

```text
Context-aware AI assistance
AI embedded into existing workflows
Lightweight assistant interaction patterns
```

How to mention it:

```text
My browser AI assistant work helped me think about AI as a workflow layer instead of a separate destination.
```

---

## 5. Core User Journey

The final prototype should focus on one end-to-end journey:

```text
1. Patient opens the app.
2. Patient describes symptoms in a conversational input.
3. AI streams the response.
4. Free-text symptoms become structured clinical cards.
5. AI asks 1–2 clarifying questions.
6. Patient confirms or edits the structured summary.
7. App recommends specialist types.
8. App shows provider matches.
9. Patient chooses a provider.
10. Patient books an appointment.
11. App shows confirmation and visit-prep summary.
```

This directly supports the target role because it demonstrates:

```text
Premium mobile experience
Creative AI interaction
Generative UI
Provider matching
Booking flow
Design-system thinking
Motion and micro-interaction design
```

---

## 6. Main Screens to Design

Build around **12 core mobile screens**.

---

### Screen 1 — Welcome / Trust Entry

**Purpose:** Establish trust immediately.

**Content:**

```text
Logo / product name
Short value statement
Privacy reassurance
Start button
Emergency disclaimer
```

**Example copy:**

```text
Find the right care faster.
Describe what you’re experiencing, and CareMatch will help organize your symptoms and guide you toward the right provider.
```

**Emergency disclaimer:**

```text
If you are experiencing chest pain, trouble breathing, severe bleeding, or a medical emergency, call emergency services immediately.
```

**Design notes:**

```text
Soft premium visual language
Clear typography
Calm healthcare palette
No scary hospital feeling
No overwhelming forms
```

---

### Screen 2 — Symptom Chat Start

**Purpose:** Let the patient type naturally.

**Components:**

```text
Chat input
Suggested symptom prompts
Privacy reminder
Optional attachment button
Optional voice input button
```

**Example prompt chips:**

```text
“I have stomach pain”
“I need a dermatologist”
“I’m not sure who to see”
“I want to book a specialist”
```

**Design challenge:**

The screen should feel conversational, but not like a generic chatbot. It should feel like a guided healthcare assistant.

---

### Screen 3 — Streaming AI Response

**Purpose:** Show that the AI is actively organizing information without overwhelming the user.

**Components:**

```text
Streaming text
Animated status label
Typing indicator
Progressive content reveal
Subtle loading shimmer
```

**Example status labels:**

```text
Organizing your symptoms...
Checking urgency signals...
Preparing a care summary...
Finding relevant specialist types...
```

**Motion idea:**

```text
Cards fade in one by one as the AI structures the patient’s message.
```

**Design goal:**

Use motion to communicate progress, not decoration.

---

### Screen 4 — Structured Symptom Cards

**Purpose:** Convert messy text into structured clinical information.

**Components:**

```text
Primary symptom card
Duration card
Severity card
Location card
Related symptoms card
Urgency signal card
Missing information card
```

**Example card content:**

```text
Primary symptom: Stomach pain
Duration: 3 days
Severity: Moderate
Related symptoms: Fatigue, nausea
Missing info: Fever? Blood in stool? Recent travel?
```

**Interaction ideas:**

```text
Tap a card to edit.
Expand a card for details.
Swipe or menu action to remove incorrect AI interpretation.
Mark a card as confirmed.
```

**Confidence labels:**

```text
High confidence
Needs confirmation
Missing detail
```

**Avoid:**

```text
Potential disease detected
High-risk condition
Diagnosis found
```

---

### Screen 5 — Clarifying Question

**Purpose:** Show that the AI does not pretend to know everything.

**Components:**

```text
AI question card
Quick answer buttons
Manual input option
Skip option
```

**Example question:**

```text
Have you had a fever, vomiting, or severe pain in the last 24 hours?
```

**Button options:**

```text
No
Yes
Not sure
Prefer to explain
```

**Why this matters:**

This screen proves mature AI UX thinking. In healthcare, uncertainty should be visible and handled respectfully.

---

### Screen 6 — Patient Summary Review

**Purpose:** Give the user control before matching or booking.

**Components:**

```text
AI-generated summary
Editable structured cards
Confirm button
Edit details button
Safety note
```

**Example copy:**

```text
Review your summary before we use it to suggest provider types.
```

**Design decision:**

The app should not use AI-generated clinical information for provider matching until the patient reviews and confirms it.

---

### Screen 7 — Specialist Type Recommendation

**Purpose:** Recommend care direction without diagnosing.

**Components:**

```text
Recommended specialist type
Reasoning summary
Alternative provider types
Urgency guidance
```

**Example copy:**

```text
Recommended starting point:
Primary Care or Gastroenterology

Why:
Your symptoms may need a general evaluation first, with possible referral to a digestive health specialist.
```

**Safe language:**

```text
Recommended starting point
May be appropriate
Discuss with a clinician
```

**Avoid:**

```text
You have X condition
You need Y doctor
The diagnosis is X
```

---

### Screen 8 — Provider Matching Component

**Purpose:** Show generative UI inside the chat stream.

This is one of the most important screens. Instead of the AI saying “Here are some doctors,” the system injects a full provider-matching module directly into the conversation.

**Components:**

```text
Provider cards
Availability
Distance
Insurance compatibility
Specialty
Patient rating
Next available appointment
Book button
Compare button
```

**Example provider card:**

```text
Dr. Elena Park
Gastroenterology
Accepts Blue Shield PPO
Next available: Tomorrow, 2:30 PM
4.8 rating
12 miles away
```

**Interaction ideas:**

```text
Swipe horizontally through provider cards.
Tap a card to expand.
Tap Book to enter booking flow.
Tap Compare to view multiple providers.
```

**Why this matters:**

This is the strongest demonstration of generative UI. The AI is not only returning text. It is creating an actionable interface.

---

### Screen 9 — Provider Detail

**Purpose:** Let the patient build trust before booking.

**Components:**

```text
Provider photo placeholder
Specialty
Clinical focus
Accepted insurance
Location
Availability
Why this match
Patient-friendly explanation
Book CTA
```

**Example copy:**

```text
Why this match:
Dr. Park focuses on digestive symptoms and has appointment availability within 48 hours.
```

**Design notes:**

```text
Avoid clutter.
Use strong card hierarchy.
Make the booking CTA obvious.
Use calm, readable information density.
```

---

### Screen 10 — Booking Flow

**Purpose:** Make scheduling feel seamless.

**Components:**

```text
Date selector
Time slots
Appointment type
Insurance confirmation
Reason for visit summary
Continue button
```

**Flow:**

```text
Choose date
Choose time
Confirm visit reason
Confirm insurance
Book appointment
```

**Design principle:**

Keep it short. The user already gave symptom context, so the booking flow should not force them to re-enter everything.

---

### Screen 11 — Booking Confirmation

**Purpose:** End with confidence and clarity.

**Components:**

```text
Confirmation message
Provider name
Date/time
Location
What to bring
AI-generated visit summary
Add to calendar
Share summary
```

**Example copy:**

```text
Your appointment is booked.
We also prepared a short visit summary you can review before your appointment.
```

**Important card:**

```text
Summary to discuss with your provider
```

---

### Screen 12 — Low-Confidence / Escalation State

**Purpose:** Show mature AI product thinking.

**Components:**

```text
Low-confidence warning
Missing information
Recommended next step
Urgent care guidance
Human review option
```

**Example copy:**

```text
I need a little more information before suggesting a provider confidently.
Please answer a few more questions, or contact urgent care if symptoms are severe.
```

**Why this matters:**

This shows that you understand healthcare AI should not overstate certainty.

---

## 7. Design System Plan

Create a dedicated Figma page called:

```text
Design System
```

### Tokens to define

```text
Color
Typography
Spacing
Radius
Shadow
Blur / glass texture
Motion timing
Icon style
```

### Color system

Use a calm healthcare palette.

Suggested categories:

```text
Primary: deep blue / medical navy
Secondary: soft teal
Background: warm off-white or premium dark background
Surface: translucent glass card
Success: green
Warning: amber
Error: red
Neutral: gray scale
```

Avoid overusing neon gradients. The product should feel premium and trustworthy, not like a sci-fi dashboard.

### Typography system

Define:

```text
Large title
Screen title
Section title
Card title
Body
Caption
Metadata
Button label
```

The product should feel native, readable, and accessible.

### Core components

Build reusable components for:

```text
Button
Input field
Prompt chip
Chat bubble
Streaming message block
Clinical info card
Editable clinical card
Confidence label
Provider card
Provider detail card
Booking time slot
Calendar selector
Progress/status indicator
Bottom sheet
Toast
Error banner
Emergency notice
Navigation bar
Tab bar
```

### Component states

For each important component, design states:

```text
Default
Pressed
Loading
Disabled
Selected
Error
Success
Expanded
Collapsed
```

---

## 8. AI Interaction Design Plan

Create a Figma page called:

```text
AI Interaction Model
```

### Input-to-output transformation

Show this pipeline visually:

```text
User free text
→ AI extracts symptoms
→ AI creates structured cards
→ User confirms or edits
→ AI recommends provider type
→ AI injects provider booking UI
→ User books appointment
```

### AI response states

Design these states:

```text
Idle
Listening / typing
Streaming
Structuring
Needs confirmation
Ready to recommend
Low confidence
Error
Human handoff needed
Completed
```

### Example AI state labels

```text
Understanding your symptoms...
Organizing details...
Checking if more information is needed...
Preparing provider matches...
```

### Human-control patterns

Include:

```text
Edit card
Remove card
Regenerate
Explain why
Confirm summary
Change provider type
Skip AI recommendation
```

**Design principle:**

A strong AI product designer does not make the AI feel like a black box. The user should understand what the AI generated, why it matters, and how to change it.

---

## 9. Motion and Micro-Interaction Plan

Create a Figma page called:

```text
Motion Spec
```

You do not need to animate everything. Pick 5 high-value moments.

### Motion 1 — AI streaming to structured cards

```text
User sends symptom message.
AI status appears.
Text streams briefly.
Clinical cards slide/fade into the chat.
```

**Purpose:**

```text
Shows that the AI is transforming messy input into usable structure.
```

### Motion 2 — Card edit interaction

```text
Tap symptom card.
Card expands into editable bottom sheet.
Save collapses it back into the chat.
```

**Purpose:**

```text
Gives the user control over AI interpretation.
```

### Motion 3 — Provider card injection

```text
After summary confirmation, the provider-matching module appears inside the conversation.
```

**Purpose:**

```text
Shows generative UI, not just chatbot text.
```

### Motion 4 — Booking slot selection

```text
Tap a time slot.
Slot gently scales or fills.
Confirmation CTA becomes active.
```

**Purpose:**

```text
Makes scheduling feel responsive and confident.
```

### Motion 5 — Booking confirmation

```text
Confirmation card appears with subtle success motion.
Visit summary fades in below.
```

**Purpose:**

```text
Creates closure and trust after a high-stakes action.
```

---

## 10. Figma File Structure

Set up your Figma file like this:

```text
00 Cover
01 Problem & Goal
02 User Journey
03 Information Architecture
04 Low-Fidelity Wireframes
05 Design System
06 AI Interaction Model
07 High-Fidelity Screens
08 Prototype Flow
09 Motion Spec
10 Engineering Handoff
11 Portfolio Case Study Assets
```

This structure makes the work easier to present in interviews and easier to convert into a portfolio case study.

---

## 11. 10-Day Build Timeline

### Day 1 — Define the case study

**Deliverables:**

```text
Project brief
User problem
Persona
Core journey
Success criteria
Safety boundaries
```

**Tasks:**

```text
Write the problem statement.
Define the patient persona.
Define what the AI can and cannot do.
Choose the main flow.
List all screens.
Create a rough sitemap.
```

**Definition of done:**

```text
You can explain the project in 30 seconds.
You know exactly what screens you are building.
You have a clear boundary: provider discovery, not diagnosis.
```

---

### Day 2 — User journey and flow mapping

**Deliverables:**

```text
Journey map
Task flow
AI state diagram
Information architecture
```

**Tasks:**

```text
Map the user journey from symptom input to booking.
Identify emotional states: confused, worried, reassured, confident.
Mark friction points.
Define AI states.
Define fallback states.
```

**Key flow:**

```text
Describe symptoms
→ AI structures symptoms
→ User confirms
→ AI recommends specialist type
→ Provider matches appear
→ User books
→ Confirmation
```

**Definition of done:**

```text
Your flow is clear enough that another designer could understand it without explanation.
```

---

### Day 3 — Low-fidelity wireframes

**Deliverables:**

```text
12 low-fidelity mobile wireframes
1 alternate flow
1 error/fallback flow
```

**Tasks:**

```text
Sketch the main 12 screens.
Do not focus on colors yet.
Focus on layout, hierarchy, and user decisions.
Create quick variants for the provider card and clinical card.
```

**Screens to wireframe:**

```text
Welcome
Symptom chat start
Streaming response
Structured symptom cards
Clarifying question
Summary review
Specialist recommendation
Provider matching
Provider detail
Booking
Confirmation
Low-confidence fallback
```

**Definition of done:**

```text
The flow works without visual polish.
Each screen has one clear primary action.
```

---

### Day 4 — Visual direction

**Deliverables:**

```text
Moodboard
Color palette
Typography direction
UI style exploration
2–3 visual concepts
```

**Tasks:**

```text
Explore premium healthcare references.
Decide light mode, dark mode, or both.
Choose visual language.
Define trust-building patterns.
Create 2–3 versions of the main chat screen.
```

**Recommended visual direction:**

```text
Calm
Premium
Soft glass surfaces
High readability
Subtle depth
Professional healthcare trust
```

**Avoid:**

```text
Overly futuristic sci-fi UI
Too much purple gradient
Tiny unreadable text
Over-designed Dribbble look
Hospital dashboard clutter
```

**Definition of done:**

```text
You have one clear visual direction that feels premium but still usable.
```

---

### Day 5 — Design system foundation

**Deliverables:**

```text
Color tokens
Typography tokens
Spacing scale
Core components
Component variants
```

**Tasks:**

```text
Create button variants.
Create chat bubble variants.
Create clinical card variants.
Create provider card variants.
Create booking slot variants.
Create alert/error states.
```

**Minimum component list:**

```text
Button
Text input
Prompt chip
Chat bubble
AI status label
Clinical card
Provider card
Booking slot
Bottom sheet
Confirmation card
Warning banner
```

**Definition of done:**

```text
You are no longer drawing every screen manually.
Most UI elements come from reusable components.
```

---

### Day 6 — High-fidelity main flow

**Deliverables:**

```text
High-fidelity version of the 12 core screens
```

**Tasks:**

```text
Apply visual design to every screen.
Use real-looking content.
Tighten spacing.
Make CTA hierarchy consistent.
Design realistic provider cards.
Design realistic symptom cards.
```

**Important details:**

```text
Use real copy, not lorem ipsum.
Make every button label specific.
Add privacy and trust microcopy.
Show loading, selected, and confirmed states.
```

**Definition of done:**

```text
The screens look portfolio-ready as static screens.
```

---

### Day 7 — AI and generative UI polish

**Deliverables:**

```text
AI interaction model page
Structured output transformation
Generative provider component
Low-confidence AI flow
```

**Tasks:**

```text
Show how raw symptom text becomes clinical cards.
Design the AI streaming state.
Design the provider module injection.
Design the AI uncertainty state.
Add edit/regenerate/confirm controls.
```

**Key artifact:**

```text
Before: user writes messy text.
After: AI turns it into structured cards.
```

**Definition of done:**

```text
The project clearly shows AI UX beyond normal chat.
```

---

### Day 8 — Prototype and motion

**Deliverables:**

```text
Clickable Figma prototype
Motion notes
5 key animated interactions
```

**Tasks:**

```text
Connect the main flow.
Add interactive component states.
Prototype clinical card expansion.
Prototype provider card selection.
Prototype booking confirmation.
Add motion notes for major transitions.
```

**Definition of done:**

```text
Someone can click through the product from symptom input to booking confirmation.
```

---

### Day 9 — Engineering handoff page

**Deliverables:**

```text
Handoff notes
Component inventory
State table
API/data assumptions
Accessibility notes
```

**Tasks:**

```text
Document each component.
List required states.
List sample data model.
Write motion behavior notes.
Write accessibility considerations.
```

**Example state table:**

```text
Component: Clinical Card
States: default, expanded, edited, missing info, low confidence, confirmed

Component: Provider Card
States: default, selected, unavailable, insurance mismatch, loading, expanded

Component: Booking Slot
States: available, selected, unavailable, loading, confirmed
```

**Engineering assumptions:**

```text
Symptom extraction returns structured JSON.
Provider matching returns ranked providers.
Booking API returns available slots.
AI confidence is represented as high / medium / low.
```

**Definition of done:**

```text
The case study looks like something engineers could actually build from.
```

---

### Day 10 — Portfolio case study write-up

**Deliverables:**

```text
Portfolio case study
Resume bullet version
Short application description
Final Figma prototype link
```

**Tasks:**

```text
Write the story.
Show problem, process, and result.
Add screenshots.
Add motion GIFs or prototype clips if possible.
Explain design decisions.
Explain tradeoffs.
```

**Portfolio structure:**

```text
1. Overview
2. Problem
3. My role
4. Constraints
5. User journey
6. AI interaction model
7. Design system
8. Final screens
9. Prototype
10. Reflection
```

**Definition of done:**

```text
You can send this case study with your resume.
```

---

## 12. Design Decisions to Explain in the Case Study

### Decision 1 — Chat is not enough

```text
A pure chatbot would force patients to read long AI responses. I designed the AI output as structured, editable clinical cards so users can quickly verify important details.
```

### Decision 2 — AI needs confirmation

```text
Because healthcare information is sensitive and high-stakes, the AI-generated summary is not used for provider matching until the patient reviews and confirms it.
```

### Decision 3 — Provider matching should be inline

```text
Instead of sending users to a separate search page, I designed provider matching as a generative UI module inserted directly into the conversation stream.
```

### Decision 4 — Motion should clarify state

```text
Motion is used to communicate progress, structure, and confirmation, not decoration. Cards appear progressively to show the AI organizing patient input into actionable information.
```

### Decision 5 — Fallback states build trust

```text
The app includes low-confidence and missing-information states so the AI does not overstate certainty.
```

---

## 13. Product Copy Examples

### Welcome screen

```text
Find the right care faster.
Describe what you’re experiencing, and CareMatch will help organize your symptoms and guide you toward the right provider.
```

### Emergency disclaimer

```text
If you are experiencing chest pain, trouble breathing, severe bleeding, or a medical emergency, call emergency services immediately.
```

### AI streaming labels

```text
Organizing your symptoms...
Checking for missing details...
Preparing your care summary...
Looking for relevant provider types...
```

### Summary review

```text
Review your summary before we use it to suggest provider types.
```

### Specialist recommendation

```text
Recommended starting point
Based on your symptoms, primary care or gastroenterology may be appropriate places to start.
```

### Low confidence

```text
I need a little more information before suggesting a provider confidently.
```

### Booking confirmation

```text
Your appointment is booked.
We also prepared a short visit summary you can review before your appointment.
```

---

## 14. Portfolio Case Study Draft Outline

Use this exact structure when writing the final portfolio page.

```text
CareMatch AI
AI Patient Triage & Provider Booking Mobile Experience

Overview
CareMatch AI is a mobile healthcare concept that helps patients turn unstructured symptom descriptions into structured clinical cards, provider recommendations, and booking actions inside a conversational experience.

Problem
Patients often do not know what type of provider to search for. Traditional provider directories ask users to make clinical decisions before they understand what their symptoms mean. A basic chatbot can provide text, but healthcare workflows need structure, confirmation, and trust.

Goal
Design a premium mobile experience that helps patients describe symptoms naturally, review AI-structured information, and book with a relevant provider.

My Role
Product design, AI interaction design, mobile UX, design system, prototyping, motion specification.

Constraints
The product should not diagnose. It should help organize symptoms, route users to appropriate care, and support booking. The interface must handle uncertainty, missing information, and urgent-care edge cases.

Process
I mapped the patient journey, created low-fidelity wireframes, designed structured AI output patterns, built a reusable component system, and prototyped the end-to-end flow from symptom input to booking confirmation.

Key Design Solution
The main design decision was to move beyond a text-only chatbot. The AI response becomes interactive UI: symptom cards, missing-information prompts, provider matches, and booking modules appear directly inside the conversation.

Outcome
The final prototype demonstrates a mobile healthcare workflow where AI feels understandable, editable, and actionable.
```

---

## 15. Resume Bullets After Building This

Add this project to your resume after the case study is built:

```text
CareMatch AI — AI Patient Triage & Provider Booking Mobile Case Study
Figma, Mobile UX, AI Interaction Design, Generative UI, Design Systems

• Designed a premium mobile healthcare workflow that transforms unstructured patient symptom input into structured, editable clinical cards inside a conversational AI interface.
• Prototyped generative UI patterns where provider-matching cards and booking components are dynamically injected into the chat flow.
• Built a scalable mobile design system covering clinical cards, provider modules, booking states, AI confidence labels, loading states, and fallback/error states.
• Defined motion and micro-interaction behavior for AI streaming, card expansion, provider selection, booking confirmation, and low-confidence AI responses.
```

---

## 16. Short Application Description

Use this for application forms or project summaries:

```text
Designed a mobile AI healthcare case study that transforms patient symptom descriptions into structured clinical cards, provider recommendations, and booking actions inside a conversational interface. The project focuses on generative UI, human-in-the-loop AI confirmation, mobile design systems, and trust-building healthcare UX.
```

---

## 17. Final Deliverables Checklist

```text
[ ] Figma file with organized pages
[ ] 12 high-fidelity mobile screens
[ ] Complete clickable prototype
[ ] Design system page
[ ] AI interaction model page
[ ] Motion spec page
[ ] Low-confidence/error state
[ ] Provider matching generative UI component
[ ] Booking flow
[ ] Engineering handoff page
[ ] Portfolio case study write-up
[ ] 4 resume bullets
[ ] 1 short project description for applications
```

---

## 18. What Not to Build

Do **not** spend time on:

```text
Backend API
Real provider database
Real appointment scheduling
Real medical AI model
Real insurance verification
Full React Native implementation
Authentication system
Admin dashboard
```

Those are engineering-heavy and unnecessary for this role. For a Product Designer Intern application, the stronger signal is your ability to design the patient-facing experience clearly.

---

## 19. Best Final Application Strategy

Your final application package should look like this:

```text
Resume:
NoteMind + AIHL Secure Service Booking Platform + AI Inbox Copilot + CareMatch AI

Portfolio:
CareMatch AI as the featured case study

Cover letter:
Connect your AI/mobile/booking experience to Pear Care’s healthcare AI workflow

Interview story:
“I noticed my existing projects showed strong engineering and product implementation, but Pear Care’s role is deeply about the patient-facing interaction layer. So I built CareMatch AI to explore how generative AI can become structured, editable, trustworthy mobile UI instead of just text.”
```

---

## 20. Quality Bar Before You Submit

Before using this project in an application, check that it passes these standards:

```text
[ ] The project does not claim to diagnose patients.
[ ] The AI always has review, edit, and fallback states.
[ ] The main flow can be understood in under 60 seconds.
[ ] The screens look like a premium mobile app, not a generic dashboard.
[ ] The design system has reusable components and visible states.
[ ] The provider booking flow feels like a natural continuation of the AI chat.
[ ] The portfolio write-up explains decisions, not only final visuals.
[ ] The case study shows low-confidence and error handling.
[ ] The resume bullets connect clearly to Pear Care’s job description.
```

---

## 21. Optional References to Review

These are useful design references while building the project:

- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/
- Material Design 3: https://m3.material.io/
- Figma Variables: https://help.figma.com/hc/en-us/articles/15339657135383-Guide-to-variables-in-Figma
- Figma Interactive Components: https://help.figma.com/hc/en-us/articles/360061175334-Create-interactive-components-with-variants

