# Data Strategy Fundamentals

> **Type:** Study notes

## Why interviewers ask this

The JD's summary line is literally "designing and executing comprehensive data strategies." They
want to know you can reason about data at a *program* level — connecting business goals to data
capabilities — not just that you can clean a dataset or train a model.

## What a data strategy actually covers

A data strategy is the plan for how an organization acquires, stores, governs, secures, and uses
data to achieve business outcomes. It's not a tech stack choice — it's a set of decisions across:

| Pillar | Core question it answers |
|---|---|
| **Vision & business alignment** | What business outcomes does data need to enable (revenue, risk reduction, efficiency)? |
| **Governance** | Who owns what data, and what rules apply to it? |
| **Architecture** | Where does data live, and how does it flow? |
| **Quality** | Can we trust the data enough to act on it? |
| **Security & compliance** | Who can access what, and what regulations apply? |
| **People & culture** | Do the right roles (stewards, owners, analysts) exist, and is the org data-literate? |
| **Technology** | What platforms/tools actually implement the above? |

A common interview trap: candidates jump straight to "we'd use a data lake / Snowflake / Spark"
without first answering *what business decision this unblocks*. Always open with the business
question.

## A practical framework: DAMA-DMBOK knowledge areas (name-drop-worthy)

DAMA-DMBOK (Data Management Body of Knowledge) is the most widely referenced data-management
framework in enterprise/consulting contexts — knowing its names signals fluency even if you
haven't implemented every piece:

1. Data Governance
2. Data Architecture
3. Data Modeling & Design
4. Data Storage & Operations
5. Data Security
6. Data Integration & Interoperability
7. Documents & Content (increasingly: unstructured/text data — **this is where NLP plugs in**)
8. Reference & Master Data
9. Data Warehousing & Business Intelligence
10. Metadata Management
11. Data Quality

You don't need to memorize all 11 — know that the framework exists, name 3-4 confidently, and be
ready to say which ones your own experience touches most (for an NLP background, that's usually
#7, #11, and #5).

## How "translate information into action" actually happens

This JD phrase describes the data value chain:

```
Raw data → Integrated/cleaned data → Trusted, governed data → Analytics/insight → Decision/action
```

Each arrow is a place strategy work happens: integration (pipelines), trust (governance/quality),
insight (analytics/NLP/ML), and the final arrow — making sure the insight actually reaches a
decision-maker in a usable form (dashboards, alerts, APIs feeding a downstream system). Naming
this chain explicitly in an interview answer is a strong signal.

## Interview questions and model answers

**Q: "How would you design a data strategy for a new client engagement?"**
> A: "I'd start with the business goals, not the tech — what decisions is the client trying to
> make better, faster, or more confidently? From there I'd map what data already exists, assess
> its quality and governance maturity, identify the biggest gap between 'data we have' and
> 'decisions we need to support,' and prioritize architecture/tooling investment against that gap
> rather than chasing a full platform rebuild on day one."

**Q: "What's the difference between a data strategy and a data architecture?"**
> A: "Strategy is the *what and why* — business-aligned goals, governance, ownership, priorities.
> Architecture is the *how* — the technical blueprint (storage, pipelines, platforms) that
> implements the strategy. A good architecture without a strategy behind it tends to become
> technology for its own sake."

**Q: "How do you measure whether a data strategy is working?"**
> A: Tie it to business KPIs it was meant to move (time-to-insight, data-quality incident rate,
> percentage of decisions backed by governed data, adoption of a single source of truth) rather
> than purely technical metrics like "pipelines deployed."

## Exercise

Pick one real project from your background. Write one sentence for each DAMA-DMBOK area above
describing whether/how your project touched it. This becomes raw material for
[`star_stories_for_this_role.md`](../05_behavioral_and_sme_readiness/star_stories_for_this_role.md).
