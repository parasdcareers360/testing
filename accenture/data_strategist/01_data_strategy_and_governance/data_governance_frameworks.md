# Data Governance Frameworks

> **Type:** Study notes

## Why interviewers ask this

The JD explicitly lists "Monitor and assess data governance policies to ensure compliance and
security standards are met" as a responsibility. This is operational, ongoing governance work —
not a one-time design exercise — so expect questions about *how you'd keep governance alive*, not
just define it.

## Core definition

**Data governance** is the system of decision rights, accountability, and policies that determine
who can take what action, on what data, in what situation, using what methods. It answers: who
owns this data, who can access/change it, what quality bar must it meet, and how do we know rules
are being followed.

## The four things every governance program needs

1. **Ownership & stewardship roles**
   - **Data owner** — accountable for a data domain (often a business leader), sets policy.
   - **Data steward** — operationally manages quality/definitions for a domain day-to-day.
   - **Data custodian** — manages the technical storage/infrastructure (often IT/engineering).
   - A common interview question: "who owns customer PII in a CRM system?" — good answer names a
     business owner (e.g., Head of Sales/CRM) with a steward handling day-to-day definitions, and
     IT as custodian of the underlying systems — three different people/roles, not one.
2. **A data catalog + metadata management**
   - Central inventory of what data exists, what it means, where it lives, who owns it.
   - **Lineage** — tracking where a data element came from and what transformed it, critical for
     debugging trust issues and for compliance audits ("prove this number is correct").
3. **Policies and standards**
   - Data quality rules, naming/definition standards, retention policies, access policies.
4. **Monitoring & enforcement**
   - Automated data-quality checks, access audits, policy-compliance dashboards — this is the
     "monitor and assess" part of the JD line directly.

## Named frameworks worth knowing (for fluency, not memorization)

- **DAMA-DMBOK** — see [`data_strategy_fundamentals.md`](data_strategy_fundamentals.md); the
  broadest, most commonly referenced framework in consulting contexts.
- **DCAM (Data Management Capability Assessment Model)** — EDM Council's framework, popular for
  *maturity assessment* (scoring an org's governance capability 1-5 across domains) — useful to
  mention if asked "how would you assess a client's current governance maturity."
- **Operating models**: **centralized** (one governance team for the whole org — consistent but
  slow), **decentralized** (each business unit governs its own data — fast but inconsistent),
  **federated** (central policy + standards, distributed stewardship/execution — the most common
  real-world compromise, and the answer most interviewers want to hear you land on).

## Tooling landscape (name a few, don't over-claim expertise)

Data catalogs/governance platforms: **Collibra, Alation, Microsoft Purview, Informatica**. You
don't need hands-on depth in all of them — knowing the category and 1-2 names signals you've
operated in a governed environment.

## Where NLP intersects governance (important for this specific role)

This is a connection worth making proactively in an interview, since it's exactly where your
must-have skill meets the title:

- **Automated data classification**: NLP/text classification can scan unstructured documents and
  auto-tag sensitive categories (PII, financial, health) for a data catalog, rather than relying
  purely on manual tagging.
- **Entity/PII detection in free text** (NER) feeds directly into governance's data classification
  and security policies — see [`02_data_security_and_compliance/data_security_governance_and_compliance.md`](../02_data_security_and_compliance/data_security_governance_and_compliance.md).
- **Metadata enrichment**: semantic search/embeddings can make a data catalog *searchable by
  meaning*, not just by exact field name — directly supports "single source of truth... translate
  information into action."

## Interview questions and model answers

**Q: "How would you monitor whether data governance policies are actually being followed?"**
> A: "Automated checks where possible — access logs reviewed against policy, data-quality rules
> run on a schedule with alerting on breach, a catalog that flags ungoverned/unclassified data
> sources. Where automation isn't feasible, periodic stewardship review cycles with a clear
> escalation path for exceptions."

**Q: "What's the difference between a data owner and a data steward?"**
> See role definitions above — be ready to give a concrete example, not just the definition.

**Q: "How does NLP help with data governance?"**
> See the "Where NLP intersects governance" section above — have one concrete example from your
> own work ready, even a small one (e.g., "I built a classifier that flagged free-text fields
> likely to contain PII before they hit a downstream reporting layer").
