---
name: website-project
description: Use when starting or continuing a client website project end to end. Runs the user's other skills in order: business setup, design, build, polish, launch and handoff.
---

# Website Project (runs the whole pipeline)

This skill coordinates the user's other skills so he only has to say one thing, like "start a website project for [business]" or "continue the [business] project". It does not repeat their rules; load each skill when its stage begins and follow it.

The user is new to coding and business. Use plain words, keep updates short, and always tell him exactly what to do next.

## Keep track of progress
At the start, create PROJECT.md in the project folder with the client name, the stage list below and a checkbox for each. Update it after every stage. When asked to continue a project, read PROJECT.md first and resume at the first unchecked stage.

## Stages
1. **Deal** (web-business-ops): confirm the package, price, deposit and timeline. Draft the contract and the deposit invoice. STOP until the user says the contract is signed and the deposit is paid (or that this is a demo, portfolio or spec site, in which case skip to stage 2).
2. **Client info** (client-site-launch, section 1): send the user an onboarding questionnaire to forward to the client. STOP until he has the answers, or proceed with clearly marked placeholders if he says so. For a spec site, pull the real info from the business's current website and Google listing instead.
3. **Design plan** (cinematic-web-design): pick a direction that fits this business and doesn't repeat his previous sites, write DESIGN.md, and get a fresh-eyes review of the plan (polish-audit). Show the plan. STOP for approval.
4. **Build, one section at a time** (cinematic-web-design + interaction-feel): build preloader and hero first. After EACH section, run polish-audit in audit mode, fix the important issues, then STOP and tell him to open the page and give feedback. Repeat for every section.
5. **Full polish** (polish-audit): fresh-eyes audit of the whole page at 375px and 1440px, then polish. Report what changed.
6. **Client review**: draft a short message for him to send the client with the preview link. STOP for client feedback; apply it within the agreed revision rounds and tell him when a request is outside the contract (web-business-ops).
7. **Launch** (client-site-launch): replace placeholders, SEO, security, final checks, hosting, domain. Draft the final invoice. STOP before going live until he confirms final payment terms are met.
8. **Handoff** (client-site-launch + web-business-ops): handoff sheet for the client, log the payment for taxes, offer the monthly care plan, and suggest asking the client for a Google review and a referral.

## Rules
- Never skip a STOP. The user's feedback is what makes the site good.
- Never move money, sign anything, buy a domain or send messages for him; draft them and let him do it.
- If a stage needs a skill that isn't installed, say which one and continue with best judgment.
