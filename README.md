# Trip Rescue — Challenge Briefing

**Epicenter Campfire · Challenge 5**
Idea by Haripriya Ganesh

> Build a travel assistant that helps when a trip goes wrong: a cancelled train, a missed connection, a lost booking. It works out the options and tells the traveller what to do next.

| | |
|---|---|
| **Difficulty** | Medium |
| **Team** | Any level, with one person comfortable connecting an AI model to a simple interface |

---

## Purpose

Trip Rescue is an assistant for the moment a trip breaks. Instead of helping you plan, it helps you recover: it reads your bookings, understands what went wrong, and turns that into a clear, actionable next step.

## Why this challenge matters

Planning a trip is well covered by apps. What isn't covered is the moment it breaks: you are at the station, the train is cancelled, and you have ten minutes to choose between waiting, rebooking, or a bus.

The information you need is already out there, spread across:

- your booking emails,
- the carrier's rules and passenger rights, and
- the timetable.

Nobody puts it together for you. Trip Rescue does.

## Goals: MVP features

By the end of the session, the team should have a working prototype that can:

1. **Hold one trip.** Bookings are pasted in as text (train, flight, hotel), with times and booking references.
2. **Understand the problem.** Take a problem in plain words (*"my train to Tampere is cancelled"*) and work out which bookings are affected.
3. **Suggest options.** Offer two or three options with time and cost, and say which one it recommends and why.
4. **Explain entitlements.** Tell the traveller what they are entitled to (refund, compensation) under the carrier's public rules, with a link to the source.
5. **Draft the message.** Write the message to send, for example to the hotel about a late arrival, or a compensation claim to the carrier.

### Stretch goals (optional)

- Work by **voice**.
- Answer in the **traveller's own language**.

## Test inputs

Use AI to write a sample trip:

- 🚆 A train **Helsinki → Tampere**
- 🏨 A **hotel** in Tampere
- ✈️ A **flight home** the next day

Then run three things going wrong:

| # | Scenario | What the assistant should show |
|---|---|---|
| 1 | **Cancelled train** | Affected bookings (train, hotel check-in), alternatives such as a later train or a bus, refund rights, a note to the hotel |
| 2 | **Delayed flight** | Impact on the trip, options, compensation rights under passenger rights rules, a claim draft |
| 3 | **Hotel lost the booking** | Proof from the booking reference, alternative accommodation options, a message to the hotel or booking platform |

## Constraints

- **No real booking data.** All bookings are invented.
- Use **public timetables and passenger rights pages** where you can; **mock them** where you can't.

## Objective

Show that in the stressful moment when a trip breaks, an assistant can turn scattered bookings and rules into **a clear next step**.

## Definition of done (suggested)

- [ ] A sample trip (train, hotel, flight) can be loaded as pasted text
- [ ] Each of the three test scenarios returns the affected bookings
- [ ] Each scenario returns 2–3 options with time, cost and one recommendation with a reason
- [ ] Entitlements are stated with a link to the public rule
- [ ] A ready-to-send message is drafted for each scenario
- [ ] (Optional) Voice input or a reply in another language

---

# 🚀 AI Campfire Vibe Coding Session · 07.12.26

## Build a Product in 4 Hours with AI

Welcome to the Vibe Coding Party, a fast-paced collaborative mini-hackathon where multidisciplinary teams prototype real solutions using modern AI tools.

This session is designed to explore what product creation looks like in the AI-assisted development era.

Instead of presentations or lectures, **we build**.

## Event goal

The objective of the session is simple:

- 👉 Form small teams
- 👉 Choose a challenge
- 👉 Build a working prototype
- 👉 Present what you created in 4 hours

By the end of the session, each team should have:

- a working prototype, or
- a functional workflow, or
- a validated concept with a demo

Progress matters more than perfection.

## Who this event is for

This session is designed for:

- Developers
- Vibe coders
- Product managers
- Designers
- Business developers
- Founders
- AI builders
- Curious experimenters

You don't need to be technical to participate. Strong teams combine different perspectives.

## What is "vibe coding"?

Vibe coding is a collaborative approach to building products that uses AI tools as thinking partners, co-developers, and accelerators.

Instead of writing everything from scratch, teams:

- prompt
- test
- iterate
- automate
- connect tools
- refine workflows
- rapidly turn ideas into prototypes

## Event format

**Duration:** 4 hours

### 1️⃣ Kickoff (30 min)

- Introduction
- Team formation
- Challenge selection

### 2️⃣ Build session (3 hours)

Teams collaborate using AI tools to:

- explore ideas
- prototype solutions
- test workflows
- integrate APIs
- design interfaces
- validate concepts

Mentors and facilitators will support teams during the session.

### 3️⃣ Demo session (30 min)

Each team presents:

- What problem you solved
- What you built
- How AI helped
- What could be next

Short demos. Fast learning. Shared inspiration.

## Team structure

Teams are formed by the organizers and announced at the start, so every team gets a mix of levels and at least two people who can build. We try to form balanced teams so you can work well together.

Typical teams include:

- **Builders:** developers / vibe coders
- **Shapers:** product managers / designers
- **Explorers:** researchers / prompt engineers / testers
- **Connectors:** business thinkers / founders / strategists

## Challenges

You can:

1. ✔ **Join an organizer-provided challenge.** Every team picks **one challenge from the published list.** Read it before you arrive and come with an opinion: you'll have about 15 minutes at the table to agree on one. Don't debate, vote. 👉 [List of Challenges](https://app.notion.com/List-of-Challenges-3614e62ff8cb81f8b39ddac6400bdcfb?pvs=21)
2. ✔ **Bring your own idea** (talk with Dave).
3. ✔ **Join another participant's idea** (talk with Dave).

Good challenges are:

- realistic
- focused
- demo-friendly
- solvable within 3 hours

Examples:

- Build an internal AI assistant
- Prototype a workflow automation
- Create a micro-SaaS concept
- Test an agent workflow
- Design a smart interface concept

## Suggested tools

You're free to use any tools you prefer.

**Popular choices include:** Claude, ChatGPT, Cursor, VS Code, Copilot, Lovable, Kiro, Antigravity

**Optional additions:** Figma, Notion AI, Zapier / Make, Supabase, APIs of your choice

## What counts as a "prototype"?

Examples:

- ✔ working interface
- ✔ automation workflow
- ✔ chatbot assistant
- ✔ internal productivity tool
- ✔ API integration demo
- ✔ concept landing page
- ✔ interactive mockup with logic

Not required:

- ❌ production-ready system
- ❌ polished UI
- ❌ full architecture

**Speed > perfection**

## Collaboration principles

This session works best when participants:

- share ideas openly
- test quickly
- help teammates
- experiment boldly
- keep momentum

Everyone contributes.

## What success looks like

By the end of the session:

- You built something
- You learned something
- You met collaborators
- You explored AI workflows
- You experienced rapid product creation

That's a successful Vibe Coding Party.

## What to prepare before coming

**Recommended:**

- Bring your laptop
- Install your preferred AI tools
- Make sure accounts are logged in
- Get free credits for cloud and others

**Optional but helpful:**

- API keys
- starter ideas
- datasets
- templates

## Tools, tokens and credits

To complete the challenges, free trial credits will be enough. Create trial accounts on the platforms that best fit your needs.

If you're not sure which tools to choose, you can sign up for several and decide during the challenge. **Below you can find links to some tools.**

**Works in the browser, nothing to install:**

- ChatGPT: https://chatgpt.com/
- Claude: https://claude.ai/
- Gemini: https://gemini.google.com/
- Lovable: https://lovable.dev/

**Install and sign in before the event** (allow 10–20 minutes):

- Antigravity: https://antigravity.google/
- Kiro: https://kiro.dev/
- Cursor: https://cursor.com
- VS Code + GitHub Copilot: https://code.visualstudio.com/, https://github.com/features/copilot

**Only if you deploy.** Most teams demo from localhost, so skip these unless you need a public URL:

- AWS: https://aws.amazon.com/free
- Google Cloud: https://cloud.google.com/free
- Vercel: https://vercel.com/
- Netlify: https://www.netlify.com/
- Supabase: https://supabase.com/

**Not sure what to pick?** Take Claude, ChatGPT, Gemini or Kiro (Web). They work immediately in the browser and are enough to finish a challenge. Add an extra IDE later if you want one.

## Demo guidelines

End-of-session demo format: **5 minutes.**

Answer:

- What problem did you solve?
- What did you build?
- What worked?
- What would you build next?

Keep it simple. Show the result.

## After the event

Participants may be invited to:

- future vibe coding sessions
- community build days
- challenge-based collaborations
- pilot innovation programs with partners

We are building a community of AI-era product creators.

---

# Recommendations before you start working with the team

## Vibe Coding Team Starter Guide

Teams are formed by the organizers and announced at the start of the evening. When your team is called, find your table: that's where your team works for the rest of the evening.

The first 15 minutes decide how the rest of it goes: you introduce yourselves, you pick one challenge from the list, and every person ends up owning one part of the work. Do that before anyone opens a laptop.

### Step 1: Introduce yourselves (3 minutes)

Each person answers:

- Your name
- Your level:
  - Beginner
  - Intermediate
  - Advanced
- What you enjoy:
  - Design
  - Ideas
  - Coding
  - AI prompting
  - Product thinking
  - Research
  - Debugging
  - Presenting
- What you want to learn today

Very important:

> Nobody needs to be "the expert."
>
> The goal is to build together.

### Step 2: Pick your challenge (5 minutes)

Open the challenge list. Each person names their top pick, then vote. Don't debate, vote.

You don't have to do all of it. Some teams build the whole challenge, some build one part of it, some add something of their own. That's yours to decide as you go.

One thing worth deciding right now, before you build:

> "What is the smallest possible thing we can demo in 3 hours?"

Good examples:

- one landing page
- one chatbot flow
- one working button
- one AI-generated result
- one dashboard screen
- one mini automation

Rule:

> If the idea needs explaining for more than 2 minutes, it is too big.

### Step 3: Assign roles based on comfort level (5 minutes)

#### → Beginner participants

Best roles:

- prompting AI tools
- testing flows
- writing content/copy
- organizing ideas
- researching examples
- creating screenshots/demo material
- asking questions
- documenting prompts

Good beginner tasks:

- "Generate the landing page copy"
- "Test the chatbot"
- "Find 3 UI inspirations"
- "Prepare the demo story"

Important:

> Beginners should NOT sit silently watching one person code.

#### → Intermediate participants

Best roles:

- connecting components
- frontend work
- debugging
- structuring prompts
- integrating APIs/tools
- helping beginners

Good intermediate tasks:

- setting up the project
- building the first screens
- fixing bugs
- connecting forms/buttons
- deploying locally

Important:

> Intermediates are usually the momentum creators.

#### → Advanced participants

Best roles:

- reducing complexity
- architecture decisions
- unblocking the team
- guiding scope
- helping others ship faster

Good advanced tasks:

- define MVP scope
- split the work
- solve blockers
- review generated code
- mentor quietly

Important:

> Advanced people should avoid becoming "the solo builder."

The goal is:

> Make the WHOLE table productive.

### Step 4: Split the project into parallel tasks

Bad approach:

❌ Everybody watches one laptop

Good approach:

✅ Parallel micro-tasks

Example:

| Person | Task |
| --- | --- |
| Beginner | Generate content + test UX |
| Intermediate | Build frontend |
| Intermediate | Connect AI flow |
| Advanced | Fix blockers + architecture |

Some of these run in parallel from minute one: the product, the page that shows it, and the deck are three different tasks for three different people. Preparing the demo is real work, not leftover work, so give it to someone early.

Rule:

> Every person should own one small thing.

### Step 5: Build in loops

Recommended cycle:

1. Build for 20–30 min
2. Share progress quickly
3. Ask about blockers
4. Simplify if needed
5. Continue

Important:

> If stuck for 15 minutes → ask for help immediately.

#### If the team splits into two ideas

This happens. Don't argue about which idea is better; at this point nobody can know. Ask a different question:

> "Which one can we show working at 20:30?"

Still not obvious? Give both 20 minutes. Build the thinnest possible version of each, put the two screens next to each other, and pick one. The one you don't pick becomes the "what's next" part of your demo.

If you're still stuck after that, ask one of the organizers for help.

### Step 6: Keep scope tiny

The biggest danger: trying to build too much.

Your first goal is NOT:

- scale
- perfect UI
- production architecture

Your goal is:

> One working happy path.

Examples:

- one generated result
- one successful form
- one working AI response
- one clickable flow

### Step 7: Prepare the demo early

Do NOT wait until the end.

At least 30 minutes before demos:

- choose who speaks
- prepare screenshots
- define the story
- test the happy path

Simple demo structure:

1. What did we build?
2. Who is it for?
3. What works already?
4. What would we do next?

### Team mindset

**Good vibe coding teams:**

- ask questions constantly
- simplify aggressively
- help neighboring teams
- celebrate tiny wins
- learn publicly
- laugh at broken code

**Bad vibe coding teams:**

- one person doing everything
- silent beginners
- overengineering
- endless discussions
- trying to build a unicorn in 3 hours

## Golden rule ✨

> Done beats perfect.
>
> Momentum beats complexity.
>
> Collaboration beats individual brilliance.

## Final reminder

- **You don't need the perfect idea.**
- **You don't need the perfect skills.**
- **Just bring curiosity and builder energy.**

## ⚠️ Important: Intellectual property

Collaboration is definitely encouraged, but not required. The event is more about learning, experimenting, and having fun. The IP is solely on the team working on the challenge. The team will decide whether to partner with the challenge owner.
