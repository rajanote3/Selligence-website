# From a payment retry to a product decision

## The problem

A shopper sees a timeout. They want to retry. The payment provider may already have accepted the first transaction. A retry button alone can lead to a duplicate charge.

## A repeatable AI review exercise

This is a reconstructed prompt for the exercise, not a transcript.

> Act as a business analyst. For the fictional request “Let shoppers retry a payment”, distinguish a confirmed decline from a timeout. Write one observable acceptance criterion for each, list any assumptions and identify the decisions that still need an owner. Do not invent provider behaviour or policy.

| Situation | Expected behaviour to review | Decision still open |
| --- | --- | --- |
| Confirmed decline | Offer another payment method while retaining the basket. | Which decline types allow a retry? |
| Unknown outcome | Show a pending state and pause retries until the outcome is known. | Who resolves a payment that stays pending? |
| Late confirmation | Show the confirmed order without asking for a second payment. | Which system supplies the definitive status? |

The interactive example covers the unknown outcome. The other rows are proposed extensions. Confirm provider behaviour with engineering and operations before using these examples in production.

## Decisions made during development

- Raja identified retail and business credit as separate areas of expertise. The demo now distinguishes returning to a personal loan application from sharing a company document checklist.
- Raja challenged the introductory price because the scope of consulting work varies. The website explains engagement options and invites a discovery call.
- Raja corrected an early draft that treated consulting assignments as personal employment. The portfolio now distinguishes Selligence engagements from his earlier career.
- The review version gives each fictional request a risk, user story, acceptance criterion and open question. A reviewer can challenge each decision individually.

## What to measure next

Ask prospective clients to find a relevant example and explain which decision their team would need to make. Record where they hesitate. No conversion gains or time savings have been measured.
