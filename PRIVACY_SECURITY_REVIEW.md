# Relay V2.3 | Privacy and security review

[Back to Relay](README.md)

This review covers the static demo. Use fictional details only. Never enter passwords, recovery codes or real support logs.

| Area | Demo behavior | Limit |
|---|---|---|
| Identity | The visitor selects a role or tries a fictional recovery flow. | The same visitor controls both roles. There is no identity provider. |
| Actions | Rules select preset diagnostics, guided steps or escalation. | No device, directory, model or external ticket service is connected. |
| Employee notes | Ticket details are visible to the simulated reviewer. The Blender knowledge draft excludes free-text notes. | Anyone sharing the open session may see ticket details. |
| Storage | Session state lives in memory. Reload, sign out or reset to clear it. | Screenshots and copied text may remain outside the page. |
| Audit | Reviewers can inspect session activity and approval outcomes. | The log disappears when the session ends. |
| Hosting | The offline demo uses local scripts, styles and images. | A web host may log requests for the published files. |

## Before any live integration

Enforce permissions on the server. Separate requesters and approvers. Require independent approval for account unlocks and permission changes. Keep secrets outside browser files. Limit tools to approved operations and targets. Review what is recorded and retained before connecting real data.

This is a design review of a simulation. No production security certification is claimed.
