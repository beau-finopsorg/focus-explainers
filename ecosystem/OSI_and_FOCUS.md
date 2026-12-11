# OSI and FOCUS: How a Semantic Layer Wraps the Spec

## What OSI actually is

The Open Semantic Interchange (OSI) is an Apache-2.0, vendor-neutral specification for exchanging semantic models across BI, analytics, and AI tools. It is a YAML standard whose stated purpose is "write once, query anywhere" — define a metric, dimension, or join once and have every downstream tool and agent read from the same definition. It is backed by a large working group (Snowflake, dbt Labs, Databricks, Salesforce/Tableau, Oracle, ServiceNow, Cube, AtScale, GoodData, and others). The core spec is early: version 0.1.1 shipped December 2025, and the working draft is 0.2.0.dev0, explicitly labeled mutable. That is a caveat worth stating plainly in any talk: OSI is real and well-backed, but its schema is not yet frozen.

OSI's core classes are a **Semantic Model** (top-level container) holding **Datasets** (fact/dimension tables with a `source`, `primary_key`, and `fields`), **Fields** (row-level attributes with dialect-aware expressions and optional `dimension` metadata), **Relationships** (foreign-key joins, single or composite), and **Metrics** (aggregate expressions that can span datasets). Every object carries an optional `ai_context` block and `custom_extensions` for vendor-specific data.

## Why this is directly relevant to FOCUS

FOCUS and OSI solve adjacent, non-overlapping problems, which is exactly why they compose well rather than compete.

FOCUS standardizes the **data**: the columns, their datatypes, feature levels (Mandatory/Conditional/Recommended), null rules, and normative definitions. It answers "what is `BillingPeriodStart` and what must a conformant provider put in it." What FOCUS deliberately does not do is tell a BI tool how to aggregate a column, what a business user calls it, or how to express it in Snowflake versus MDX. That gap — the semantic/query layer — is precisely OSI's territory.

So the relationship is layered, not parallel:

- **FOCUS** = the physical/logical column contract. Source of truth for structure and meaning.
- **OSI** = the semantic model over FOCUS-shaped data. Source of truth for names, synonyms, dialects, joins, and metric definitions consumed by tools and LLMs.

An OSI model built on FOCUS columns is effectively a portable, machine-readable semantic layer for cloud cost data — the thing your two FinOps X '26 talks were arguing for. FOCUS gives you the guarantee that `BilledCost` means the same thing across providers; OSI gives you the guarantee that "billed spend," "invoiced cost," and `SUM(BilledCost)` resolve to that same column across BI tools and AI agents. Together they close the loop from raw billing export to an agent that answers "what did we bill in January" correctly and identically everywhere.

## The two sections Mike flagged: dialects and synonyms

Mike is right that these are the two highest-value pieces for FOCUS, because they map onto the two recurring FinOps pain points.

**Dialects** solve the "same FOCUS column, different SQL engine" problem. OSI's `expression.dialects` array lets a single field or metric carry parallel expressions keyed by dialect (the enum is `ANSI_SQL`, `SNOWFLAKE`, `MDX`, `TABLEAU`, `DATABRICKS`, `MAQL`). FOCUS says `BillingPeriodStart` is a UTC Date/Time; but one warehouse stores it as a true `TIMESTAMP_TZ`, another as an ISO-8601 string that needs casting. The dialects array is where you localize that without forking the model. This is what makes a FOCUS semantic model genuinely portable rather than "portable if you're on our stack."

**Synonyms** solve the "humans and LLMs don't speak in column IDs" problem. FOCUS display names are precise but not colloquial — nobody types `BillingPeriodStart` into a chat box; they type "start of the billing cycle" or "invoice period start." OSI's `ai_context.synonyms` (available on datasets, fields, and metrics) is the controlled vocabulary that grounds an agent so it maps natural language to the correct FOCUS column instead of hallucinating one. For FOCUS specifically this is strategic: it lets the community publish an *official* synonym set per column, which is far more defensible than every vendor's chatbot guessing independently. `ai_context` also carries `instructions` and `examples`, which is where you encode the half-open-interval rule so an agent doesn't build a double-counting closed-range filter.

## The worked example: BillingPeriod

Per Mike's suggestion, the accompanying `focus_billing_period.osi.yaml` models the FOCUS **Billing Period** dataset — deliberately the smallest clean slice, one row per billing account per period. It demonstrates every concept without noise:

- **Fields mapped 1:1 to FOCUS display names** — `BillingPeriodStart`, `BillingPeriodEnd`, `BillingAccountId`, `BillingCurrency`, `InvoiceId`. The OSI field name equals the FOCUS column ID, so the mapping is self-documenting.
- **Dimensions** — both period bounds set `dimension.is_time: true`, marking them as temporal for filtering.
- **Dialects** — `BillingPeriodStart`/`End` each carry `ANSI_SQL`, `SNOWFLAKE`, and `DATABRICKS` expressions, showing the string-vs-timestamp casting difference in place.
- **Synonyms** — each field carries the colloquial terms an analyst or agent would actually use, plus an `instructions` block on the model encoding the critical rule below.
- **The half-open interval, encoded** — FOCUS defines `BillingPeriodStart` (§3.1.13) as the *inclusive* start and `BillingPeriodEnd` (§3.1.12) as the *exclusive* end. Both are Mandatory, non-null, Date/Time in UTC. So January 2024 is `Start = 2024-01-01T00:00:00Z, End = 2024-02-01T00:00:00Z`, interval `[Start, End)`. That semantic — the single most common source of off-by-one billing bugs — lives in the model's `ai_context.instructions`, not in tribal knowledge.
- **Optional extension** — a `relationship` joining Cost and Usage to the Billing Period dimension on the composite key, plus a `billed_cost` metric (`SUM(BilledCost)` with an MDX variant), shown separately so the core stays simple while the metric+join pattern is still visible.

## Honest limitations to raise in the talk

1. **OSI is pre-1.0 and mutable.** Anything built now tracks a moving target. Frame a FOCUS/OSI mapping as a reference implementation, not a standard.
2. **The expression language isn't fully portable yet.** OSI has a working group specifically for "Advanced Metrics & Expression Language." Today the dialects array is essentially parallel hand-written SQL, not a compiled portable expression. For FOCUS's simple aggregations that is fine; for anything involving amortization or commitment math it is not yet solved.
3. **No native concept of feature levels or conformance.** OSI has no slot for FOCUS's Mandatory/Conditional/Recommended or null rules. Those have to live in `description`, `ai_context`, or a `custom_extensions` block (the example uses a `FOCUS` vendor extension). A natural community contribution would be a proposed FOCUS extension or profile so conformance metadata survives the interchange.
4. **Governance overlap is unresolved.** Who owns the canonical FOCUS-on-OSI model and its synonym set — the Foundation, or each vendor? That is a governance question worth putting to the OSI working group rather than answering unilaterally.

## Suggested next step

The cheapest high-value move is to publish a FinOps-Foundation-blessed OSI model for the full FOCUS column set, with an official synonym vocabulary and the interval/null semantics baked into `ai_context`. It makes FOCUS the reference domain model for the cost-data corner of the OSI ecosystem, and it gives every vendor's AI agent the same grounding for free. The BillingPeriod example here is the proof-of-concept for that pitch.

---

### Sources

- Open Semantic Interchange — home and about: https://open-semantic-interchange.org/
- OSI Core Metadata Specification (v0.2.0.dev0 draft): https://github.com/open-semantic-interchange/OSI/blob/main/core-spec/spec.md
- FOCUS — Billing Period Start (§3.1.13): https://focus.finops.org/focus_column/billing-period-start/
- FOCUS — Billing Period End (§3.1.12): https://focus.finops.org/focus_column/billing-period-end/
