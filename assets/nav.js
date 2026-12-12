/* Single source for the left nav, breadcrumbs and prev/next pager on every explainer page.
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
        "label": "Start Here",
        "path": "intro/focus-start-here.html"
      },
      {
        "label": "FOCUS in 5 Minutes",
        "path": "intro/focus-in-5-minutes.html"
      },
      {
        "label": "Why a Billing Standard?",
        "path": "intro/focus-why-a-standard.html"
      },
      {
        "label": "Your First FOCUS Query",
        "path": "intro/focus-first-query.html"
      },
      {
        "label": "Anatomy of a FOCUS Dataset",
        "path": "intro/focus-anatomy-of-a-dataset.html"
      },
      {
        "label": "FOCUS Terms in Plain English",
        "path": "intro/focus-glossary.html"
      },
      {
        "label": "5 Questions FOCUS Answers",
        "path": "intro/focus-5-questions.html"
      },
      {
        "label": "From Zero to FOCUS in 30 Days",
        "path": "intro/focus-30-day-path.html"
      },
      {
        "label": "Split Cost Allocation, Intuitively",
        "path": "intro/split-cost-allocation.html"
      },
      {
        "label": "Cost Granularity: Cloud vs Data Center",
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
        "label": "Why Prices Need Their Own Dataset",
        "path": "spec-1-5/focus-15-sku-price-dataset.html"
      },
      {
        "label": "Recommendations: Inputs, Not Advice",
        "path": "spec-1-5/focus-15-recommendation-dataset.html"
      },
      {
        "label": "AI Model Identity",
        "path": "spec-1-5/focus-15-ai-model-identity.html"
      },
      {
        "label": "Why That Column Is Empty",
        "path": "spec-1-5/focus-15-conditions.html"
      },
      {
        "label": "Who, or What, Actually Spent This",
        "path": "spec-1-5/focus-15-actor-identity.html"
      },
      {
        "label": "When Most of Your Spend Is “Other”",
        "path": "spec-1-5/focus-15-service-category.html"
      },
      {
        "label": "When “Savings” Is a Reporting Choice",
        "path": "spec-1-5/focus-15-pricing-columns.html"
      },
      {
        "label": "A Token Is Not a Token",
        "path": "spec-1-5/focus-15-ai-pricing-dimensions.html"
      }
    ]
  },
  {
    "id": "spec14",
    "title": "FOCUS 1.4 concepts",
    "items": [
      {
        "label": "Making the Bill and the Data Agree",
        "path": "spec-1-4/focus-14-invoice-detail.html"
      },
      {
        "label": "Is This Month Finished?",
        "path": "spec-1-4/focus-14-billing-period.html"
      },
      {
        "label": "Priced, Billed, and Paid",
        "path": "spec-1-4/focus-14-currency-chain.html"
      },
      {
        "label": "Contract Commitment, Deepened",
        "path": "spec-1-4/focus-14-contract-commitment.html"
      },
      {
        "label": "The Denominator Nobody Had",
        "path": "spec-1-4/focus-14-commitment-eligibility.html"
      },
      {
        "label": "The Rules That Are Not Columns",
        "path": "spec-1-4/focus-14-attributes.html"
      },
      {
        "label": "Provider and Publisher Are Gone",
        "path": "spec-1-4/focus-14-provider-publisher.html"
      }
    ]
  },
  {
    "id": "spec13",
    "title": "FOCUS 1.3 concepts",
    "items": [
      {
        "label": "When FOCUS Stopped Being One Table",
        "path": "spec-1-3/focus-13-datasets.html"
      },
      {
        "label": "Knowing Without Downloading",
        "path": "spec-1-3/focus-13-recency.html"
      },
      {
        "label": "When One Cell Holds a List",
        "path": "spec-1-3/focus-13-json-objects.html"
      }
    ]
  },
  {
    "id": "spec12",
    "title": "FOCUS 1.2 concepts",
    "items": [
      {
        "label": "The Section That Requires Nothing",
        "path": "spec-1-2/focus-12-supported-features.html"
      },
      {
        "label": "What Kind of Account Is This?",
        "path": "spec-1-2/focus-12-account-types.html"
      },
      {
        "label": "Telling You a Column Is Going Away",
        "path": "spec-1-2/focus-12-schema-change.html"
      }
    ]
  },
  {
    "id": "spec11",
    "title": "FOCUS 1.1 concepts",
    "items": [
      {
        "label": "How Much of the Commitment Did You Use?",
        "path": "spec-1-1/focus-11-commitment-quantity.html"
      },
      {
        "label": "What a SKU Actually Costs",
        "path": "spec-1-1/focus-11-sku-details.html"
      }
    ]
  },
  {
    "id": "spec10",
    "title": "FOCUS 1.0 foundations",
    "items": [
      {
        "label": "Four Columns Called Cost",
        "path": "spec-1-0/focus-10-four-costs.html"
      },
      {
        "label": "Two Quantities, Two Units, Two Clocks",
        "path": "spec-1-0/focus-10-quantities.html"
      }
    ]
  },
  {
    "id": "ecosystem",
    "title": "Tools and ecosystem",
    "items": [
      {
        "label": "The MCP Server, Explained",
        "path": "ecosystem/focus-mcp-explained.html"
      },
      {
        "label": "The Validator, Explained",
        "path": "ecosystem/focus-validator-explained.html"
      },
      {
        "label": "Understanding the Data Model",
        "path": "ecosystem/focus-data-model-explained.html"
      },
      {
        "label": "FOCUS and Open Semantic Interchange",
        "path": "ecosystem/osi-focus-explainer.html"
      },
      {
        "label": "Ways to Contribute",
        "path": "ecosystem/focus-ways-to-contribute.html"
      }
    ]
  }
];
