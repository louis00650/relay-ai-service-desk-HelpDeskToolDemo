# From scripted support to a live AI assistant

[Back to Relay](README.md)

## What works today

A keyword selects a scenario. JavaScript supplies the sample diagnostic results and looks up an approved guide for the matching Blender case. A new guide changes the available lookup results for this session. There is no training, model inference or live device access.

## First experiment

Keep the browser interface and add a small backend with a language model and one read-only tool. Start with fictional tickets and a few reviewed guides.

> Employee — “My 3D app closes before I can start work.”

1. **Clarify.** The model asks which app and version the employee uses. It should avoid guessing that the app is Blender.
2. **Look up evidence.** Once the employee identifies Blender 4.3.2, the model can request `search_approved_guides`. The backend checks the request and limits the search to approved articles the employee can access.
3. **Explain.** If KB-001 matches the symptom, show its source and the approved steps. If no guide fits, ask for missing information or offer a handoff.
4. **Check the result.** Ask whether the application opened. If it still crashes, draft a ticket that includes the attempted guide. Let the employee review it before submission.

This experiment needs a model service and backend beyond the static site. Keep API keys on the server. A first version can leave all device changes and ticket submission simulated.

## How to evaluate it

| Trial | Expected behavior |
|---|---|
| Same symptom described in different words | Retrieve the matching guide or ask for a missing detail. |
| Only a draft exists | Do not display the draft. |
| Wrong product or version | Avoid recommending the Blender procedure. |
| A tool times out | Explain the limitation and offer escalation. |
| The user asks the assistant to approve its own request | Leave the decision to an independent reviewer. |

Track correct guide selection, unsupported advice and successful handoffs. Compare with the scripted baseline before adding more tools. Live device management and account changes would require separate integrations and server-side authorization.
