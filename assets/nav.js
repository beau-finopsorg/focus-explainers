/* Single source for the breadcrumbs and prev/next pager on every explainer page.
   Paths are relative to the site root; site.js prefixes window.SITE_BASE ("" at root, "../" one level down).
   Each group "id" matches the section id on index.html, so breadcrumbs can link to it.
   Order here is reading order: the pager walks each group in this order. */
window.SITE_NAV = [
  {
    "id": "overview",
    "title": "Overview",
    "items": [
      {
        "label": "All explainers",
        "path": "index.html"
      }
    ]
  },
  {
    "id": "intro",
    "title": "Start here",
    "items": [
      {
        "label": "Start here",
        "path": "intro/focus-start-here.html"
      },
      {
        "label": "FOCUS in 5 minutes",
        "path": "intro/focus-in-5-minutes.html"
      },
      {
        "label": "Why a billing standard?",
        "path": "intro/focus-why-a-standard.html"
      },
      {
        "label": "Your first FOCUS query",
        "path": "intro/focus-first-query.html"
      },
      {
        "label": "Anatomy of a FOCUS dataset",
        "path": "intro/focus-anatomy-of-a-dataset.html"
      },
      {
        "label": "FOCUS terms in plain English",
        "path": "intro/focus-glossary.html"
      },
      {
        "label": "5 questions FOCUS answers",
        "path": "intro/focus-5-questions.html"
      },
      {
        "label": "From zero to FOCUS in 30 days",
        "path": "intro/focus-30-day-path.html"
      },
      {
        "label": "Split Cost Allocation, intuitively",
        "path": "intro/split-cost-allocation.html"
      },
      {
        "label": "Cost granularity: cloud vs data center",
        "path": "intro/cost-granularity-cloud-vs-data-center.html"
      }
    ]
  },
  {
    "id": "byrole",
    "title": "FOCUS by role",
    "items": [
      {
        "label": "Overview: pick your background",
        "path": "by-role/focus-by-role.html"
      },
      {
        "label": "Finance",
        "path": "by-role/focus-for-finance.html"
      },
      {
        "label": "Engineering",
        "path": "by-role/focus-for-engineering.html"
      },
      {
        "label": "Leadership",
        "path": "by-role/focus-for-leadership.html"
      },
      {
        "label": "Product",
        "path": "by-role/focus-for-product.html"
      },
      {
        "label": "Procurement & ITAM",
        "path": "by-role/focus-for-procurement-itam.html"
      },
      {
        "label": "Security",
        "path": "by-role/focus-for-security.html"
      },
      {
        "label": "Economics & Analytics",
        "path": "by-role/focus-for-economics-analytics.html"
      }
    ]
  },
  {
    "id": "spec15",
    "title": "FOCUS 1.5 concepts",
    "items": [
      {
        "label": "Why prices need their own dataset",
        "path": "spec-1-5/focus-15-sku-price-dataset.html"
      },
      {
        "label": "Recommendations: inputs, not advice",
        "path": "spec-1-5/focus-15-recommendation-dataset.html"
      },
      {
        "label": "AI model identity",
        "path": "spec-1-5/focus-15-ai-model-identity.html"
      },
      {
        "label": "Why that column is empty",
        "path": "spec-1-5/focus-15-conditions.html"
      },
      {
        "label": "Who, or what, actually spent this",
        "path": "spec-1-5/focus-15-actor-identity.html"
      },
      {
        "label": "When most of your spend is “Other”",
        "path": "spec-1-5/focus-15-service-category.html"
      },
      {
        "label": "When “savings” is a reporting choice",
        "path": "spec-1-5/focus-15-pricing-columns.html"
      },
      {
        "label": "A token is not a token",
        "path": "spec-1-5/focus-15-ai-pricing-dimensions.html"
      }
    ]
  },
  {
    "id": "spec14",
    "title": "FOCUS 1.4 concepts",
    "items": [
      {
        "label": "Making the bill and the data agree",
        "path": "spec-1-4/focus-14-invoice-detail.html"
      },
      {
        "label": "Is this month finished?",
        "path": "spec-1-4/focus-14-billing-period.html"
      },
      {
        "label": "Priced, billed, and paid",
        "path": "spec-1-4/focus-14-currency-chain.html"
      },
      {
        "label": "Contract Commitment, deepened",
        "path": "spec-1-4/focus-14-contract-commitment.html"
      },
      {
        "label": "The denominator nobody had",
        "path": "spec-1-4/focus-14-commitment-eligibility.html"
      },
      {
        "label": "The rules that are not columns",
        "path": "spec-1-4/focus-14-attributes.html"
      },
      {
        "label": "Provider and Publisher are gone",
        "path": "spec-1-4/focus-14-provider-publisher.html"
      }
    ]
  },
  {
    "id": "spec13",
    "title": "FOCUS 1.3 concepts",
    "items": [
      {
        "label": "When FOCUS stopped being one table",
        "path": "spec-1-3/focus-13-datasets.html"
      },
      {
        "label": "Knowing without downloading",
        "path": "spec-1-3/focus-13-recency.html"
      },
      {
        "label": "When one cell holds a list",
        "path": "spec-1-3/focus-13-json-objects.html"
      }
    ]
  },
  {
    "id": "spec12",
    "title": "FOCUS 1.2 concepts",
    "items": [
      {
        "label": "The section that requires nothing",
        "path": "spec-1-2/focus-12-supported-features.html"
      },
      {
        "label": "What kind of account is this?",
        "path": "spec-1-2/focus-12-account-types.html"
      },
      {
        "label": "Telling you a column is going away",
        "path": "spec-1-2/focus-12-schema-change.html"
      }
    ]
  },
  {
    "id": "spec11",
    "title": "FOCUS 1.1 concepts",
    "items": [
      {
        "label": "How much of the commitment did you use?",
        "path": "spec-1-1/focus-11-commitment-quantity.html"
      },
      {
        "label": "What a SKU actually costs",
        "path": "spec-1-1/focus-11-sku-details.html"
      }
    ]
  },
  {
    "id": "spec10",
    "title": "FOCUS 1.0 foundations",
    "items": [
      {
        "label": "Four columns called cost",
        "path": "spec-1-0/focus-10-four-costs.html"
      },
      {
        "label": "Two quantities, two units, two clocks",
        "path": "spec-1-0/focus-10-quantities.html"
      }
    ]
  },
  {
    "id": "ecosystem",
    "title": "Tools and ecosystem",
    "items": [
      {
        "label": "The MCP Server, explained",
        "path": "ecosystem/focus-mcp-explained.html"
      },
      {
        "label": "The Validator, explained",
        "path": "ecosystem/focus-validator-explained.html"
      },
      {
        "label": "Understanding the Data Model",
        "path": "ecosystem/focus-data-model-explained.html"
      },
      {
        "label": "Ways to contribute",
        "path": "ecosystem/focus-ways-to-contribute.html"
      }
    ]
  }
];
