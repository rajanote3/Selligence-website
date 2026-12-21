# Selligence · AI-assisted product development

**[Product design & customer experience case study](DESIGN-JOURNEY.md)** — How Selligence explored six homepage concepts, weighed client privacy against personalisation and chose what to test next.

[Live consultancy website](https://selligence.com.au) · [Review the interactive examples](index.html) · [Product decisions](CASE-STUDY.md)

How can a consultancy show prospective clients what a business analyst actually does? This project takes four ordinary feature requests and makes the hidden decisions visible. Open index.html in a browser and choose Payments under Sample work.

## Signature redesign · v1.17 review branch

[Design system, asset guide and staging instructions](SIGNATURE.md). Run `node preview.cjs` and open [the local review index](http://127.0.0.1:8317/review) to see the assembled website. The original HTML files supply content and metadata to the build.

## Project ownership

Raja Ramalingam, Founder & Principal Consultant at Selligence, defined the market, service areas and brand direction. He challenged the public pricing, clarified the history of the client work and supplied the professional context. OpenAI Codex assisted with drafting, design alternatives, implementation and automated checks.

The demo runs locally with fictional, prewritten cases. It makes no model calls. The AI work demonstrated here is in product discovery, iteration and review during development.

## Run and review

1. Open index.html locally. No build, account or API key is needed.
2. Run `node check.cjs` with Node.js 20 or newer.
3. Review the four scenarios in the browser. The revised demo adds the initial brief and the risk behind each acceptance criterion.

The checks cover scenario changes, selection state, anchor targets, PDF presence and the script hash. They do not test browser rendering. The main branch is the source of truth for website code and assets. The current host publishes approved releases manually. See [the release process](RELEASING.md).

## Release checklist

- Check phone and desktop layouts, keyboard navigation and PDF download.
- Confirm client references, quotation permissions and attribution before publication.
- Keep source documents, credentials, DNS verification records and private feedback outside this repository.
- Check the host applies the response headers after deployment.
