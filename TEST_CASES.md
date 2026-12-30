# Relay V2.3 | Browser test cases

[Product overview](README.md) · [Acceptance summary](UAT_REPORT.md)

Open `index.html` in Chrome. Use fictional notes. Reset between rows unless a row continues an earlier scenario. Keep the same tab when switching roles.

| ID | Action | Expected result |
|---|---|---|
| R01 | Start a VPN case, create a ticket and retry submission. | One ticket remains with the original ID. |
| R02 | Open the VPN ticket as Admin, start review, add a resolution and resolve it. | The employee can read the resolution on the same ticket. |
| R03 | Request an account unlock twice while it is pending. | Both attempts reference one request. The employee has no decision controls. |
| R04 | In Approval Center, reject without a comment, then supply one and reject. | The first attempt stays pending. The second records the reason and leaves the account locked. |
| R05 | Request another unlock and approve it as Admin. | The simulated unlock completes. The audit log records the decision. |
| R06 | Use Account recovery from the welcome screen and simulate failed verification. | No request is submitted. The visitor can retry or contact IT. |
| R07 | Start the Blender walkthrough and run the profile test. | The clean profile opens, the normal profile crashes and no automatic fix runs. |
| R08 | Continue R07. Include a sample note, create a ticket, verify the fix and inspect Knowledge. | The draft excludes the note. A repeat case before approval still requires investigation. |
| R09 | Approve the draft, repeat the case, try the guide and confirm success. | KB-001 appears. The session still has just one ticket. |
| R10 | Repeat R09, select Still crashing and create a ticket. | A second ticket records the failed KB-001 attempt. |
| R11 | In Analytics enter 1,000 cases, 15 minutes, $40 per hour and $2,000 cost. Then set cost to zero. | ROI moves from 400% to N/A. |
| R12 | Reload after creating a ticket. | The role screen returns and the session tickets disappear. |

These are reproducible browser scenarios. The separate Python home lab has its own test suite.
