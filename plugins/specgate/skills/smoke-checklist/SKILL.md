---
name: smoke-checklist
description: Use at the end of a plan, before hands-on testing. Produces five checks to run in five minutes on the test app, for people who do not read code.
---

# End-of-plan smoke checklist

1. Read the spec and the plan that was just executed.
2. Write **five checks** in plain language, to run on the local test app in about five minutes:
   - 1 main path ("do this, you should see that");
   - 1 edge case (empty field, extreme value);
   - 1 error case (what happens if something is missing);
   - 1 visual check (is the new feature noticeable and clear?);
   - 1 regression check (did an old feature break?).
3. For each check say: where to click, what to expect, what to report if it differs.
4. Ask the human for the result of each. Every anomaly becomes a fix step in the plan.
