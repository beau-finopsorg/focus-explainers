# FOCUS explainers

Plain-language explainers for the FinOps Open Cost and Usage Specification (FOCUS). The specification is published at https://focus.finops.org.

## Unofficial

These explainers are a personal and community project by Beau Nelford, FOCUS Technical Community Architect, acting in a personal and community capacity. They are not official FOCUS, FinOps Foundation, or Linux Foundation publications, and they do not state a project position. See [DISCLAIMER.md](DISCLAIMER.md).

## Website

The explainers are published at https://beau-finopsorg.github.io/focus-explainers/, with the unofficial banner on every page.

Version 1.5 was ratified on December 3, 2026. The 1.5 pages were first written against the working draft. Each one now opens with a note on what ratified, and that note takes precedence over the body text.

The site is GitHub Pages from the `main` branch, root (`/`) folder. There is no build step: `index.html` is the landing page, and changes pushed to `main` go live as they are.

## What is here

- [Start here](intro/focus-start-here.html): what FOCUS is, a first query, a glossary, and a 30-day adoption path ([PDF](pdf/FOCUS-Zero-to-30-Days.pdf)).
- [FOCUS by role](by-role/focus-by-role.html): finance, engineering, leadership, product, procurement and ITAM, security, and analytics.
- Concept pages by version: [1.0](index.html#spec10), [1.1](index.html#spec11), [1.2](index.html#spec12), [1.3](index.html#spec13), [1.4](index.html#spec14), [1.5](index.html#spec15).
- [Tools and ecosystem](index.html#ecosystem): the MCP server, the validator, the data model, contributing, and Open Semantic Interchange.

Shared page chrome is in `assets/`. To add a page, put it in the right section folder, link `../assets/site.css`, `../assets/nav.js`, and `../assets/site.js`, and add it to `assets/nav.js` and `index.html`.

If an explainer and the specification disagree, the specification wins.

## Report a correction

Open a [correction issue](https://github.com/beau-finopsorg/focus-explainers/issues/new?template=correction.yml). Link the part of the specification that shows the right answer. For feedback on the specification itself, use https://focus.finops.org/feedback/.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenses

- Code, scripts, and HTML/JS: MIT, Copyright (c) 2026 Beau Nelford.
- Written documentation: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Text quoted from the specification remains under its own CC BY 4.0 license.

See [LICENSE-NOTES.md](LICENSE-NOTES.md).

## Sibling repos

- https://github.com/beau-finopsorg/focus-tools: schema maps, spec compare, and reference architectures.
- https://github.com/beau-finopsorg/focus-ecosystem: a community link index.
- https://github.com/beau-finopsorg/focus-gap-analyses: dated readings of public vendor documentation.
