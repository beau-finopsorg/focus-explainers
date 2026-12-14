---
title: "FOCUS explainers | Unofficial community project"
url: "https://beau-finopsorg.github.io/focus-explainers/"
description: "Unofficial plain-language explainers for the FinOps Open Cost and Usage Specification: introductions, role guides, and concept pages for versions 1.0 through 1.5."
---

# FOCUS, in plain language.

Where to start, what the specification means for your role, and what changed in each version from 1.0 to 1.5.

- **48** explainers
- **6** FOCUS versions covered, 1.0 to 1.5
- **7** role guides

The specification itself lives at [focus.finops.org](https://focus.finops.org). Use it as the source of truth. For interactive schema maps and reference architectures, see [FOCUS tools](https://beau-finopsorg.github.io/focus-tools/).

## Start here

Plain-language starting points: what FOCUS is, why a billing standard helps, and how to read a dataset.

- [Start Here](https://beau-finopsorg.github.io/focus-explainers/intro/focus-start-here.html): New to FOCUS? Pick the door that fits you, practitioner, vendor, or leader, and get the right next three steps.
- [FOCUS in 5 Minutes](https://beau-finopsorg.github.io/focus-explainers/intro/focus-in-5-minutes.html): A plain-language, no-jargon introduction to FOCUS, the open standard that turns every cloud and software bill into one common format.
- [Why a Billing Standard?](https://beau-finopsorg.github.io/focus-explainers/intro/focus-why-a-standard.html): A short read on why technology billing needs a common standard at all, and what changes once it has one.
- [Your First FOCUS Query](https://beau-finopsorg.github.io/focus-explainers/intro/focus-first-query.html): A guided, copy-paste walkthrough: run your first query against real FOCUS data in the Sandbox and understand the answer, no setup required.
- [Anatomy of a FOCUS Dataset](https://beau-finopsorg.github.io/focus-explainers/intro/focus-anatomy-of-a-dataset.html): A plain-language tour of a FOCUS billing file: what a row is, and what the handful of columns you actually use first really mean.
- [FOCUS Terms in Plain English](https://beau-finopsorg.github.io/focus-explainers/intro/focus-glossary.html): A beginner glossary for FOCUS, every term you'll meet, defined in one or two plain sentences, with no jargon left unexplained.
- [5 Questions FOCUS Answers](https://beau-finopsorg.github.io/focus-explainers/intro/focus-5-questions.html): The business payoff of FOCUS in plain terms: five real questions about your technology bill, and the FOCUS use case that answers each one.
- [From Zero to FOCUS in 30 Days](https://beau-finopsorg.github.io/focus-explainers/intro/focus-30-day-path.html): A week-by-week, crawl-walk-run plan for adopting FOCUS for the first time. Small steps, one win per week.
- [Split Cost Allocation, Intuitively](https://beau-finopsorg.github.io/focus-explainers/intro/split-cost-allocation.html): One meter, several tenants, one honest way to divide the bill. Here’s the mental model behind FOCUS’s Data Generator-Calculated Split Cost Allocation feature, in five minutes.
- [Cost Granularity: Cloud vs Data Center](https://beau-finopsorg.github.io/focus-explainers/intro/cost-granularity-cloud-vs-data-center.html): An interactive model that puts public cloud and data center cost side by side at six bucket sizes, from one hour to one year, and shows where their variation swaps places.

Printable: [From zero to FOCUS in 30 days (PDF)](https://beau-finopsorg.github.io/focus-explainers/pdf/FOCUS-Zero-to-30-Days.pdf)

## FOCUS by role

The same specification seen from finance, engineering, leadership, product, procurement, security, and analytics.

- [Overview: pick your background](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-by-role.html): New to FOCUS? Start from your background. Beginner guides to the FinOps Open Cost and Usage Specification for finance, engineering, leadership, product, procurement, security, and analytics.
- [Finance](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-finance.html): A beginner guide to FOCUS for finance professionals: reconcile spend to invoices, allocate to cost centers, and budget from one consistent set of numbers.
- [Engineering](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-engineering.html): A beginner guide to FOCUS for engineers: see cost by service, tag, and resource, catch anomalies, and check commitment coverage, the same way on every cloud.
- [Leadership](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-leadership.html): A beginner guide to FOCUS for leaders: one trustworthy, consistent view of technology spend across every vendor to steer the business with.
- [Product](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-product.html): A beginner guide to FOCUS for product teams: compute unit economics, cost-to-serve, and margin from consistent, normalized cost data.
- [Procurement & ITAM](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-procurement-itam.html): A beginner guide to FOCUS for procurement and IT asset management: commitments, contracts, licenses, and consumption in one comparable shape for stronger renewals.
- [Security](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-security.html): A beginner guide to FOCUS for security teams: use consistent cost and usage data as an early-warning signal for anomalies, shadow spend, and unexpected regions.
- [Economics & Analytics](https://beau-finopsorg.github.io/focus-explainers/by-role/focus-for-economics-analytics.html): A beginner guide to FOCUS for economists and analysts: clean, normalized inputs for modeling, forecasting, unit economics, and cross-vendor benchmarking.

## FOCUS 1.5 concepts

Concept explainers for FOCUS 1.5, which was ratified on December 3, 2026. These pages were first written against the working draft and are being rewritten against the ratified specification, so a page may still describe a draft proposal, or open with a note on what changed. Where a page and the [ratified specification](https://focus.finops.org/docs/specification/v1-5/) disagree, the specification is right.

- [Why Prices Need Their Own Dataset](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-sku-price-dataset.html): SKU Price is the preview Reference dataset in FOCUS 1.5 (§3.5, 23 columns, not evaluated for conformance), and Catalog Discovery and Price Estimation (§2.4) is the preview feature that uses it to find published prices and estimate future cost.
- [Recommendations: Inputs, Not Advice](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-recommendation-dataset.html): FOCUS 1.5 has no Recommendation dataset. It does carry the facts a recommendation is computed from: commitment eligibility, unused commitment, contract terms, and, in preview, catalog prices.
- [AI Model Identity](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-ai-model-identity.html): The same model can come from its developer or from a cloud provider. FOCUS 1.5 names it with four SkuPriceDetails properties: ModelDeveloper, ModelFamily, ModelId, and ModelVersion.
- [Why That Column Is Empty](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-conditions.html): FOCUS 1.5 Section 4 defines 26 named operating model conditions, and each Conditional (or gated Recommended) column's presence rule and Content Constraints row names the condition that decides whether it must appear.
- [Who, or What, Actually Spent This](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-actor-identity.html): PrincipalId, CredentialId, and RequesterDetails record who made the request behind a charge. They do not record who benefited, and on a shared platform that is a different question.
- [When Most of Your Spend Is “Other”](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-service-category.html): ServiceCategory keeps the same nineteen allowed values in FOCUS 1.5 (§3.1.58.2), six category descriptions drop their cloud-only wording, and ServiceSubcategory gains one value, Bare Metal (§3.1.61.2).
- [When “Savings” Is a Reporting Choice](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-pricing-columns.html): A plain-language walkthrough of how FOCUS 1.5 defines ListUnitPrice and ContractedUnitPrice, tiered SKU Price IDs, the PricingCurrency columns and SkuPriceDetails, with a tier calculator and a table of what changed from 1.4.
- [A Token Is Not a Token](https://beau-finopsorg.github.io/focus-explainers/spec-1-5/focus-15-ai-pricing-dimensions.html): Input, output, cache reads, and cache writes bill at different rates. FOCUS 1.5 labels them with TokenDirection and TokenCacheAction, two SkuPriceDetails properties.

## FOCUS 1.4 concepts

Concept explainers for FOCUS 1.4.

- [Making the Bill and the Data Agree](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-invoice-detail.html): The Invoice Detail dataset connects an invoice to the cost data line for line and defines how far apart they may be.
- [Is This Month Finished?](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-billing-period.html): A closed period can still change underneath you, and the status column will not tell you. The Billing Period dataset is six columns that turn “do I need to reload this?” into a query.
- [Priced, Billed, and Paid](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-currency-chain.html): Quoted in credits, invoiced in dollars, settled in euros. FOCUS carries all three and refuses to pick one, and pointedly declines to give you an exchange rate column.
- [Contract Commitment, Deepened](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-contract-commitment.html): FOCUS 1.4 grows the Contract Commitment dataset from thirteen columns to thirty, so a commitment can be tracked as it burns down.
- [The Denominator Nobody Had](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-commitment-eligibility.html): One JSON column added in FOCUS 1.4 supplies the pool of spend that was actually eligible for a commitment, and changes the coverage answer.
- [The Rules That Are Not Columns](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-attributes.html): Whether a correction arrives as a new file or a reversal row, whether you must deduplicate, whether anything is missing, none of it is a column. It is §4, and v1.4 rewrote it.
- [Provider and Publisher Are Gone](https://beau-finopsorg.github.io/focus-explainers/spec-1-4/focus-14-provider-publisher.html): Two columns removed, and the deprecation notice makes it look like a rename. On marketplace and reseller data, the rename gives you the wrong answer and nothing in the output looks broken.

## FOCUS 1.3 concepts

Concept explainers for FOCUS 1.3.

- [When FOCUS Stopped Being One Table](https://beau-finopsorg.github.io/focus-explainers/spec-1-3/focus-13-datasets.html): Section 3 was renamed from “Columns” to “Datasets” and the glossary quietly dropped the words “cost and usage”.
- [Knowing Without Downloading](https://beau-finopsorg.github.io/focus-explainers/spec-1-3/focus-13-recency.html): A finished export and an unfinished one look identical from the outside.
- [When One Cell Holds a List](https://beau-finopsorg.github.io/focus-explainers/spec-1-3/focus-13-json-objects.html): A charge can draw on two commitments at once, and a flat bag of key-value pairs has nowhere to put the second.

## FOCUS 1.2 concepts

Concept explainers for FOCUS 1.2.

- [The Section That Requires Nothing](https://beau-finopsorg.github.io/focus-explainers/spec-1-2/focus-12-supported-features.html): v1.2 added a whole new section 2 and renumbered the rest of the specification.
- [What Kind of Account Is This?](https://beau-finopsorg.github.io/focus-explainers/spec-1-2/focus-12-account-types.html): FOCUS flattens every provider's hierarchy into two tiers, which is why one query works everywhere.
- [Telling You a Column Is Going Away](https://beau-finopsorg.github.io/focus-explainers/spec-1-2/focus-12-schema-change.html): v1.2 gave schema metadata a vocabulary for change: a deprecation flag and a rename breadcrumb.

## FOCUS 1.1 concepts

Concept explainers for FOCUS 1.1.

- [How Much of the Commitment Did You Use?](https://beau-finopsorg.github.io/focus-explainers/spec-1-1/focus-11-commitment-quantity.html): v1.0 could tell you a commitment hour was wasted. v1.1 added the two columns that say how many, and a new kind of spec subsection warning you not to double-count them.
- [What a SKU Actually Costs](https://beau-finopsorg.github.io/focus-explainers/spec-1-1/focus-11-sku-details.html): Two opaque provider strings became self-describing in v1.1. One says what is being metered, the other what the priced thing actually is, and the second turned out to be the extension point FOCUS later used for AI.

## FOCUS 1.0 foundations

The four cost columns and the quantity columns that everything else builds on.

- [Four Columns Called Cost](https://beau-finopsorg.github.io/focus-explainers/spec-1-0/focus-10-four-costs.html): On a simple row they are all the same number, which is why people treat them as interchangeable. Add one upfront purchase and they diverge, and only one of them ever matches your invoice.
- [Two Quantities, Two Units, Two Clocks](https://beau-finopsorg.github.io/focus-explainers/spec-1-0/focus-10-quantities.html): FOCUS gives you two ways to measure the same event and two ways to date it.

## Tools and ecosystem

Explainers for the tools and projects around the specification.

- [The MCP Server, Explained](https://beau-finopsorg.github.io/focus-explainers/ecosystem/focus-mcp-explained.html): The FOCUS MCP Server gives AI assistants live, read-only access to the FOCUS specification. A visual guide to what it is, how it works, and how to connect.
- [The Validator, Explained](https://beau-finopsorg.github.io/focus-explainers/ecosystem/focus-validator-explained.html): Check a billing dataset against the FOCUS specification, rule by rule. A visual guide to the online FOCUS Validator: how to use it, what it checks, and what happens to your file.
- [Understanding the Data Model](https://beau-finopsorg.github.io/focus-explainers/ecosystem/focus-data-model-explained.html): The FOCUS Data Model spreadsheet describes every column in FOCUS 1.4: 123 columns across 4 datasets, each defined by 17 fields. A visual guide to what's inside and how to use it.
- [Ways to Contribute](https://beau-finopsorg.github.io/focus-explainers/ecosystem/focus-ways-to-contribute.html): Every level of contribution to FOCUS, mapped by how much time it takes per week, from reading Slack to becoming a maintainer.

Unofficial community project by Beau Nelford, acting in a personal and community capacity. Not an official FOCUS, FinOps Foundation, or Linux Foundation publication. The published specification at https://focus.finops.org is authoritative.
