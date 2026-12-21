# Designing for trust in banking consulting

**Selligence · Product design and customer experience · Raja Ramalingam**

[Decision](#the-decision) · [Iterations](#what-changed-and-why) · [Six concepts](#six-ways-to-open-the-conversation) · [Prototype 09](#one-homepage-three-openings) · [Validation](#how-to-challenge-the-decision)

> How can an executive judge the quality of a consultant’s thinking before sharing a single project detail?

Imagine a payments lead who sees a customer tap **Pay** and receive no confirmation. Should the customer try again? Could a second tap cause a duplicate payment? Which team needs to know what happened? A visitor can explore those questions using a fictional transaction. They never have to upload a process map or disclose an incident.

That example captures the product decision behind the redesign. Show how Selligence works before asking for a conversation.

## The decision

Start with **07A**, the relationship-led Framer concept. It identifies banking as the specialism and makes clear who will work with the client. Bring the selected work closer to the headline, use 07C’s editorial layout and offer 07B’s interactive checkout example as an optional way to go deeper. Explore Webflow’s wide photographic openings and transitions between sections.

**Status** — The founder selected a working hybrid after comparing three interactive variants. The full redesign is staged for review. The review reflects the founder’s judgement and an AI-assisted design critique. Customer preference and conversion impact remain open questions.

**My role** — As founder and product owner, I set the audience, challenged the layouts, prioritised trust and selected the direction. I used Codex to explore alternatives and document trade-offs, and Framer and Webflow to generate draft designs. I kept the live site separate from the experiments.

## What changed and why

| Observation from the design review | Decision | Trade-off to test |
|---|---|---|
| A public assessment could ask a banking team for information they would hesitate to share. | Make the six-stage consulting method visible. Demonstrate decisions with fictional examples and offer a private conversation. | Visitors lose instant personalisation. Can they still recognise their own problem? |
| A price on the homepage could anchor perceptions before the scope was clear. | Explain the engagement and offer a 30-minute discovery call. | Can a buyer qualify the service without a published fee? |
| On mobile the signature S appeared only after scrolling. | Keep the brand visible in the first view. Let the story scroll naturally. | Check that the mark leaves room for legible copy. |
| The early layouts gave photographs more space than evidence. | In 02, move to a complete homepage with real work and substantive copy. | Does the opening still feel calm? |
| Across 03–05, headings competed with body copy. | Take motion from 03, navigation from 04 and the consulting credentials of 05. | Keep movement optional and navigation predictable. |
| 06 had a coherent structure, but its appearance still felt generic. | Keep the [type scale and layout reference](prototype-06.css). Reopen art direction through six native design briefs. | Consistency alone could reproduce the same visual problem. |

## Six ways to open the conversation

The [six original briefs](DESIGN-BRIEFS.txt) held the business facts, audience and calls to action broadly constant. Each platform received two directed briefs and one open exploration. The platform and brief both varied, so this comparison cannot isolate the effect of the tool.

| Concept | What a buyer sees first | What to take forward | Why it needs editing |
|---|---|---|---|
| **07A · Framer** | “Complex banking. Clear thinking. A direct relationship.” Deep green, serif type and Melbourne river photography. | Name the practitioner and offer direct contact. | Show evidence sooner and trim empty space. |
| **07B · Framer** | “One tap. A thousand things that need to work.” An interactive checkout. | Let visitors experience the consequences of a payment decision. | A payments-only opening could obscure lending and product work. |
| **07C · Framer** | “Complexity in. Clarity out.” Architectural photography beside a short headline. | Use the split layout and clear links to work and expertise. | The headline could belong to almost any consultancy. |
| **08A · Webflow** | “Make spending rules testable.” A narrow problem with a concrete outcome. | Use the wide photographic treatment and a specific problem in the NAB story. | Spending controls are only one part of the practice. |
| **08B · Webflow** | “Make strategic choices deliver.” Alternating sections and service groupings. | Vary the pace between capabilities and evidence. | Repeated strategy language delays the proof. |
| **08C · Webflow** | “What happens at checkout?” A Coles Pay introduction beside a form. | Open a case study with a question. | The form asks for details early and the headline broke across words in review. |

08C used a separate page in 08B’s project because the workspace allowed two standalone drafts. The custom redesign failed to save, so the opening was edited manually. Its shared styling limits the visual comparison. The briefs record intent, including where the result fell short.

## One homepage, three openings

Keep the headline, calls to action, project evidence and rest of the page identical. Change only the presentation of the opening.

| 09A · Cinematic | 09B · Editorial | 09C · Immersive |
|---|---|---|
| Melbourne panorama with dark green overlay | Text beside a single architectural photograph | Controlled sequence of banking, payments and digital imagery |
| **Hypothesis** — local context creates recognition | **Hypothesis** — separation makes the message easier to scan | **Hypothesis** — changing imagery communicates breadth |
| Watch contrast and image weight | Watch reading order on phones | Provide pause and a static reduced-motion version |

**Proposed opening**

> Complex banking. Clear thinking. Confident delivery.
>
> Work directly with Raja Ramalingam on banking, lending, payments and digital transformation. Independent Melbourne consultancy since 2007.
>
> Explore our work · Start a conversation

**Visual direction** — Forest green (#123C32), ivory (#F7F5EF), charcoal (#222824), sage (#DCE5D5) and restrained champagne (#C5AC78). Pair contemporary serif headings with readable sans-serif copy. Check contrast before assigning colours to text. The archived 06 stylesheet records an earlier palette.

### The visitor journey after the opening

1. **Is this relevant?** Show selected engagements, then expandable expertise panels covering credit, payments, business analysis, product management, process optimisation and responsible AI.
2. **What did you actually do?** Let the visitor choose an example. Coles Pay connects loyalty, gift cards and payments across channels. NAB traces virtual card spending controls into tests and training. ANZ translates accessibility requirements into component acceptance criteria.
3. **How would you approach my problem?** Walk through the six-stage Selligence Method. Show where value, priority and delivery choices enter the business case. Offer a fictional simulation without collecting project data.
4. **Who stands behind the work?** Pair professional endorsements with insights and a short principal profile. Keep the discovery call easy to find throughout.

Use keyboard-operable case navigation, visible focus and expandable panels that announce their state. Preserve normal scrolling. Ensure the story still makes sense without animation, autoplay or hover.

## What changed after comparing the prototypes

I wanted the local identity of 09A, the quiet editorial pacing of 09B and a way to show more than one industry from 09C. The hybrid, **09D**, keeps the headline still while four photographs crossfade. The first view is always Melbourne. The ivory masthead and split practice section carry the editorial direction into the page.

The next review raised a different question. Would a prospective client understand what it feels like to work with us? A workshop illustration now accompanies the engagement options. The exercises keep imagery outside their controls. This preserves the space needed to compare options, especially on small screens.

The website includes illustrative AI-generated imagery. These scenes do not document specific engagements or identify client teams. The selection reflects founder review. Independent usability testing remains outstanding.

[ v1.17 design system and review instructions ](SIGNATURE.md)

## How to challenge the decision

These are proposed tests. No participant results have been collected for this comparison.

| Task | Observe | Decision rule |
|---|---|---|
| Give banking sponsors and product leads five seconds with one randomly assigned opening. Ask what the firm does and who they would work with. | Record unaided answers before showing alternatives. | If they recall the skyline but miss the banking offer, revise the copy or try 09B. |
| Ask a lending lead to find relevant experience and a payments lead to explain one deliverable. | First click, time to relevant evidence, mistaken assumptions. | If both choose checkout but the lending lead finds no relevant work, broaden the featured examples. |
| Ask visitors to explore the method without entering business information. | Hesitation, perceived disclosure requirements and completion. | Remove any step that appears to require sensitive input. |
| Ask how they would speak to the consultant. | Discovery call findability and what they expect to happen next. | If the route or commitment is unclear, revise the invitation before adding another form. |

Test on phone and desktop, rotate presentation order and include keyboard and reduced-motion checks. Record anonymised observations alongside the design version. After launch, compare engagement with case studies and discovery-call starts against the previous homepage, accounting for traffic source. A booking click alone cannot establish lead quality.

[Back to project](README.md) · [Earlier product decisions](CASE-STUDY.md)
