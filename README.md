# Trip Rescue

A travel assistant for the moment a trip breaks: a cancelled train, a delayed flight, a lost hotel booking. It works out the options and tells the traveller what to do next.

Built by Team 2 at the Epicenter AI Campfire, 07.12.26.

## What is where

### Application: the working prototype
| Location | Contents |
|---|---|
| [`backend/`](backend/) | FastAPI + Gemini server |
| [`frontend/`](frontend/) | SvelteKit web app |
| [`start.command`](start.command) | Starts both on macOS |

### App building: planning and test material
| File | Contents |
|---|---|
| [Technical blueprint](app-building/TripRescue.docx) | Tech stack, system prompt, test data, role split |
| [User queries and trip options](app-building/USER%20QUERIES%20AND%20TRIP%20OPTIONS.md) | The three disruption scenarios |
| [Mock data](app-building/mockup%20data%20form.md) | Sample trip as request text |

### Guidelines: the challenge and event rules
| File | Contents |
|---|---|
| [Challenge briefing](guidelines/challenge-briefing.md) | Goals, constraints, definition of done, team guide |
| [Challenge briefing (Word)](guidelines/Trip%20Rescue%20%E2%80%94%20Challenge%20Briefing%20%28AI%20Campfire%2007.12.26%29.docx) | The same briefing as a document |

### Visuals: design and presentation
| File | Contents |
|---|---|
| [UI notes and ideas](visuals/UI%20NOTES%20AND%20IDEAS.txt) | Early layout and interaction ideas |
| [Pitch deck](visuals/NextLeg_Team2_Pitch.pptx) | Team 2 presentation |

## Run the app

You need Python, Node.js and a Gemini API key.

1. Add the line `GEMINI_API_KEY=your-key` to `backend/.env`. Never commit this file.
2. On macOS, double-click `start.command`.
3. Open http://localhost:5173.

To start the two parts by hand, see the commands in [CLAUDE.md](CLAUDE.md).
