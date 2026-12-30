# Design issue | Who can approve an unlock?

[Back to Relay](README.md)

## What the employee saw

An earlier prototype showed **Simulate approval** and **Simulate denial** alongside the lockout diagnosis. A visitor using the employee view could appear to approve their own request. That made it hard to tell who was responsible for the decision.

## What changed

1. Employees can request review and follow a ticket. Repeating a pending request reuses its ID.
2. The Admin Approval Center owns the decision. A reviewer must supply a reason to reject. The ordinary ticket resolution path cannot complete a pending unlock.
3. The employee can read the outcome. The session audit log records the decision.
4. A separate recovery entry lets a locked-out visitor simulate verification before requesting help.

![Admin review of a pending unlock](assets/admin.png)

## How to check the fix

Repeat [R03–R06](TEST_CASES.md). Compare the ticket ID before and after switching roles. Check that a rejection keeps the account locked and that a later approval applies to the new request.

## Remaining limitation

One visitor can switch roles to see both sides. A live service would need separate authenticated people and server-side authorization for the specific account and action.
