# Build Prompt: Clever Sales Rep Training & Call Prep Tool

## What to build
A single-page web app (React artifact) for Clever sales reps with two modes, selectable from a home screen: **Training Mode** and **Call Prep Mode**. Both modes are voice-based conversations where Claude plays the customer.

Use browser speech APIs (SpeechRecognition for mic input, SpeechSynthesis for spoken responses) for the back-and-forth. Include a visible text transcript alongside the audio so reps can follow along and review afterward.

Use `window.storage` for persistence. Individual rep scores are private (shared: false); only a team-wide aggregate is shared (shared: true), gated to a manager view — see **Privacy & Login** below.

## Privacy & Login
- On first use, the rep enters their **email** to identify themselves. This is a simple identifier field, not real authentication — `window.storage`'s "personal" scope is tied to each person's own Claude.ai login, so as long as each rep opens the app under their own account, their raw scores stay private to them automatically.
- Individual training history/scores are stored under a personal key (`training-history`, shared: false) — visible only to that rep.
- After each session, the app also updates a **team aggregate** (shared: true) — rolled-up stats only (e.g., average scores by focus area, session counts, trend over time), with no individual names or raw scores attached.
- A **Manager View** tab is shown only when the entered email matches Jillian Sciacca's — this is a soft UI gate, not enforced security (anyone who typed her email could see it), which is a real limitation to flag to the team given this is a client-side app with no backend auth.

---

## Mode 1: Training Mode

**Purpose:** Low-stakes roleplay practice, 15–20 min sessions, with feedback at the end.

**Setup screen:**
- Rep selects a focus: **Random** (they don't know the product ahead of time — more realistic), **IDM**, or **MFA**.
- Rep enters their name (for score history).

**During the roleplay:**
- Claude plays a customer persona (drawn from the persona library below), initiating with a realistic opening question or objection related to the chosen focus area.
- Claude should behave like a real district stakeholder: skeptical, budget-conscious, sometimes technical, sometimes vague. Vary persona and difficulty across sessions.
- Since there's no video, convey tone/body language through bracketed cues in the transcript (e.g., *[crosses arms, unconvinced]*, *[leans in, interested]*) alongside the spoken line, so reps practice reading non-verbal signals in text form.
- Cap the session at 15–20 minutes (soft timer shown on screen; Claude wraps naturally near the end).

**End-of-session feedback:**
- Score 1–5 on **Sales Acumen** and 1–5 on **Product Knowledge** using the rubric below.
- One specific, actionable piece of feedback — e.g., "Next time, ask who else is involved in the decision before pitching pricing" or "The correct answer to the SAML question was X."
- Save the score + focus area + date to the rep's private history (visible only to them), and roll the score into the shared team aggregate (no name/identity attached) for the Manager View.

**Scoring rubric (built in, editable later):**

*Sales Acumen (1–5)*
1. Missed discovery — jumped to pitching without understanding needs.
2. Some structure, but reactive; asked few clarifying questions.
3. Solid discovery and objection handling; followed a logical call flow.
4. Strong control of the conversation; uncovered real pain points; tailored value prop; handled objections smoothly.
5. Consultative mastery — layered discovery, created urgency, clear next steps, strong rapport.

*Product Knowledge (1–5)*
1. Incorrect or confused technical answers.
2. Accurate on basics only; couldn't handle follow-ups.
3. Accurate on core features; some gaps on edge cases or integrations.
4. Strong technical fluency; correctly compares against competitors (e.g., Entra, Okta).
5. Expert-level; anticipates technical objections; correctly cites relevant standards (FERPA, FIDO2, SAML, least-privilege); adjusts technical depth to the audience.

**Content library (generic placeholders — rep/user will customize later):**
- **Personas:** District IT Director (technical, cautious about integration complexity), Superintendent (budget/outcomes focused, low patience for jargon), Director of Curriculum/Digital Learning (cares about student experience, not security details), CISO/Security Lead (deeply technical, wants compliance specifics).
- **Common objections:** "We already get MFA free with Microsoft Entra," "We don't have budget this cycle," "Our IT team is stretched thin for a new rollout," "We tried an SSO project before and it failed."
- **Common questions:** "How does this integrate with our SIS?", "What's the rollout timeline?", "How do you handle FERPA/Ed Law 2-d compliance?", "What happens if a student loses their device?"
- **Product knowledge basics:** Clever SSO/SAML fundamentals, MFA methods (PIN, picture-based for young students, device-based for staff), account lifecycle automation, positioning vs. Entra/Okta free tiers.

---

## Mode 2: Call Prep Mode

**Purpose:** Dry-run an upcoming real call. Claude plays the actual customer, using real research + internal call history. The rep leads; Claude only responds — it does not introduce new topics or questions on its own.

**Setup screen:**
- Rep enters: customer/district name, state, school website.
- On submit, the app researches the account before the roleplay starts:
  - Web search for public info (district size, recent board meeting notes, relevant news, current tech stack signals).
  - Pull prior context from **Gong** (call recordings/transcripts), **Starbridge** (signals, procurement intel, buyer summaries), and **Granola** (meeting notes) for that account.
  - Synthesize into a short **pre-call briefing** shown to the rep before the roleplay starts: key stakeholders, open threads, last interaction summary, any competitive signals (e.g., a prior Summit K12 Holdings-type signal), and open questions.

**During the roleplay:**
- Claude responds in-character as the real contact(s) at that district, grounded in the researched context (their tone, past concerns, stated priorities).
- Claude does **not** proactively ask new questions or steer the conversation — it only reacts to what the rep says, mirroring how the real call will actually unfold with the rep leading.
- If the rep says something factually inconsistent with the researched context, Claude can note it gently in-character (e.g., a stakeholder correcting them) rather than breaking the roleplay.

**After the roleplay:**
- No formal score — this mode is about readiness, not evaluation.
- Short recap: reminders of anything important the rep didn't bring up but should before the real call (e.g., an open competitive threat, a stakeholder they haven't looped in, an unresolved objection from a past call).

---

## Content Library Management
Add a **Content Library** tab (visible to everyone, or gated to the manager view if you'd rather only Jillian can edit it) where personas, objections, common questions, and product knowledge can be edited directly in the app — no rebuild needed. Store this content in a shared config key (shared: true) so every rep's session pulls from the current version.

- Editing happens in-app: text fields per persona/objection/question, with a "Save" that writes to shared storage.
- This means once you have your real docs ready, you paste the content directly into the app rather than sending it back to me to edit code.
- If you'd rather manage this content as source documents (e.g., a Google Doc or Guru card) instead of typing into the UI, that's also workable — just let me know and I'll wire it to pull from Google Drive or Guru instead of a manual text field.

## Technical notes for the build
- React artifact, Tailwind for styling, lucide-react for icons.
- Speech: Web Speech API (`SpeechRecognition` for input, `speechSynthesis` for output). Note in the UI that voice works best in Chrome desktop.
- Storage: `window.storage` — personal key (shared: false) for each rep's own history; shared keys (shared: true) for the team aggregate and the content library config.
- Call Prep research: use the Anthropic API from within the artifact with `mcp_servers` set to the Gong, Starbridge, and Granola connector URLs, plus the web_search tool, to build the pre-call briefing before the roleplay begins.
- Keep the content library (personas, objections, product knowledge, rubric) in an easily editable config object/section so it can be swapped out once real docs are ready.
