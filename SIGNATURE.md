# Selligence Signature · v1.17 review candidate

[Design decisions](DESIGN-JOURNEY.md) · [Project](README.md)

## Review locally

Use Node.js 22 or newer. Run `node preview.cjs` and visit [the 29-page checklist](http://127.0.0.1:8317/review). The preview listens only on the local computer, serves the assembled pages with the release security headers and discards analytics events. External calendar and form links remain real. Use sample information only. The private dashboard and its data are outside this public preview.

The checklist stores only the selected page flags in this browser. It is excluded from the release. The preview writes generated files in a sibling review-117 directory. Use a dedicated workspace.

## System
| Element | Direction | Implementation |
| --- | --- | --- |
| Identity | Forest #123c32, ivory #f7f5ef, sage #dce5d5, gold #c5ac78 for accents | signature.css |
| Typography | Source Serif 4 for display, DM Sans for reading and controls | type.css, local font assets and FONT-LICENSES.txt |
| Composition | Wide Melbourne opening, ivory navigation, short editorial introductions, anchored tasks | landing.tpl, landing.css and signature.cjs |
| Motion | Eight-second scene cycle, manual controls, static reduced-motion start, keyboard-operable navigation | landing.js and signature.js |
| Collaboration | Use workshop imagery alongside engagement choices, keep task areas clear | workshop.webp |
| Learning | Introduce a decision question at each simulation stage, keep fictional examples local | signature.js and existing simulation generators |

## Changing photography

The four opening assets are melbourne.webp, banking.webp, payments.webp and digital.webp. The practice uses architecture.webp. The workshops use workshop.webp. Keep the filenames to replace an image without touching the templates. For another placement, edit the pictures map in signature.cjs and include any new file in assets. The first scene needs a dark left side behind the headline, with detail on the right. Review at 320, 375, 768 and 1440 pixels. Keep decorative images empty-alt and describe meaningful images. Record permission before using real customer photographs.

## How the release fits together

The original page generators still provide structured data, content, forms and interactive logic. signature.cjs applies the shared navigation, page layouts and styles after generation. The homepage combines the selected template with existing examples and enquiry features. The build calculates script hashes from the assembled HTML and only allows same-origin fonts. The hosting adapter adds WebP and TrueType responses. No credentials or live analytics are required to review.

Run `node check.cjs` for the existing checks. With Playwright and Chrome available, start the preview and run `node audit117.cjs` and `node interactions117.cjs`. These exercise the public routes, responsive layouts, links, menu, project and endorsement carousels, checkout, wallet, requirements examples and simulation navigation. Screenshots go into temporary folders.

The local review also used axe-core 4.10.3 on initial page states. This cannot assess every interaction, photograph, screen reader or device. Real-device review, production network timing and end-to-end booking confirmation remain separate. Run `node release.cjs` from a clean checkout to build a candidate. Publication is a separate decision.
