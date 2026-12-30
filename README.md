# Relay | IT service desk simulator

**Louis Yeung · Portfolio project · V2.3**

[![Try Relay Live Demo](https://img.shields.io/badge/Try%20Relay-Live%20Demo-3451DB?style=for-the-badge)](https://louis00650.github.io/relay-ai-service-desk-HelpDeskToolDemo/)

[Product tour with screenshots](PRODUCT_TOUR.md) · [AI integration plan](AI_ROADMAP.md) · [Browser tests](TEST_CASES.md)

When Blender crashes twice, should IT have to solve the same problem twice? Relay shows how one technician’s verified fix can become a guide for the next employee. If the guide fails, the employee can pass the findings to IT without starting over.

**How I used AI**  
I designed the support scenarios, decided where human approval was needed and tested the employee and admin workflows. I used AI coding tools to help implement the browser demo, write tests and prepare documentation. The assistant in this version uses scripted replies and fictional data. It makes no live LLM calls.

![Relay compares two simulated Blender launches and shows why automatic changes are unavailable](assets/blender.png)

## Try the demo in two minutes

[Open the live demo](https://louis00650.github.io/relay-ai-service-desk-HelpDeskToolDemo/) or run `index.html` offline from the extracted project folder. No setup, credentials or API key required. Use fictional details only. Stay in the same tab so the second case can use the first case’s guide.

1. **Diagnose.** Choose **Login as User → Start walkthrough → Run simulated test**. A clean profile works. The usual profile crashes. Relay flags a possible extension issue.
2. **Escalate.** Choose **Create ticket → Review as Admin → Simulate fix & verify**. Open **Knowledge** to see the draft linked to the original ticket.
3. **Approve.** Select **Approve for this session → Try repeat case as User**. The same symptom and version now match guide KB-001.
4. **Check the outcome.** Select **Try guided steps in simulation → Yes, it opened**. No second ticket is needed. Try the other outcome to see how **Still crashing** routes the case back to IT.

Switch roles to see both sides. Refresh to start over. The [illustrated tour](PRODUCT_TOUR.md) also covers account recovery, approval and business impact.

## What a live AI version could do

A language model could interpret unfamiliar wording, ask a follow-up question and use a read-only tool to find approved guides. A backend would check permissions and require independent approval for sensitive changes. The [development plan](AI_ROADMAP.md) describes a small first experiment and how to test it.

## How the demo works

```mermaid
flowchart TD
    A[Employee reports a problem] --> B[Scripted checks]
    B --> C{Matching approved guide?}
    C -->|Yes| D[Employee tries guide]
    D --> E{Resolved?}
    E -->|Yes| F[Confirm self-service]
    E -->|No| G[Send findings to IT]
    C -->|No| G
    G --> H[Technician verifies a fix]
    H --> I[Admin reviews draft]
    I -->|Approved| J[Guide available for repeat cases]
    J -.-> C
```

The static app uses HTML, CSS and plain JavaScript. [relay.js](relay.js) handles chat, tickets, role views and analytics. [software.js](software.js) handles the sample inventory, Blender checks and guide approval. State lives in the current tab. Role switching models a review process. It provides no real authentication or permission enforcement.

## Engineering notes

- [Browser test cases](TEST_CASES.md) and [acceptance summary](UAT_REPORT.md)
- [Design issue and fix: Who can approve an unlock?](BUG_CASE_STUDY.md)
- [Privacy and security review](PRIVACY_SECURITY_REVIEW.md)
