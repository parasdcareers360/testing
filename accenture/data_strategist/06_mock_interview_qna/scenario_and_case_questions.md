# Scenario and Case-Style Questions

> **Type:** Study notes

Consulting-adjacent roles (Accenture included) often phrase interview questions as client
scenarios rather than textbook questions. The grading criteria is usually: did you clarify
requirements, did you structure your answer, did you name real trade-offs, did you connect
technical choices back to business value. Practice the **structure** below on each scenario, not
just the "right answer."

## Structure to use for every scenario question

1. **Clarify** — ask 1-2 clarifying questions before diving in (volume, latency needs,
   sensitivity of data, existing infrastructure). This alone is a strong signal — don't skip it.
2. **Frame the approach** — state your high-level plan in 2-3 sentences before detailing it.
3. **Detail with trade-offs** — walk the approach, naming at least one alternative you considered
   and why you didn't pick it.
4. **Name risks/governance considerations** — this is the differentiator for *this* JD
   specifically; most candidates stop at the technical design.
5. **Close with a success metric** — how would you know it worked?

## Scenario 1 — Unstructured support tickets, multilingual, PII-sensitive

> "A client's customer support tickets are unstructured free text in 5 languages. They want to
> extract actionable insight (common issues, sentiment trends) while staying compliant with data
> privacy requirements. How would you approach this?"

**Outline an answer using the structure above:**
- Clarify: volume/day, which languages dominate, existing tooling, what "actionable insight" means
  to the business (a dashboard? routing automation?), any regulatory scope (GDPR/DPDP if
  applicable regions).
- Frame: language-detect → PII-redact → classify/topic-model → aggregate into a reporting layer.
- Detail: language ID early; either multilingual model or per-language pipelines (trade-off:
  multilingual model = simpler ops, per-language = potentially higher per-language accuracy); NER
  for PII detection and masking before persistence; topic modeling if categories aren't predefined
  yet, classification once categories stabilize.
- Risks/governance: data residency if tickets reference individuals across jurisdictions, consent
  basis for analyzing support text, redaction must happen *before* data lands in any shared
  analytics store.
- Success metric: reduction in manual ticket triage time, or measurable lift in issue-detection
  speed for emerging problems, with a PII-leak rate near zero in a compliance audit.

## Scenario 2 — Building a "single source of truth" for a merged entity

> "After an acquisition, the client has two separate customer databases with inconsistent IDs and
> formats. Leadership wants one unified customer view. How would you approach it?"

**Outline:** This is an MDM/entity-resolution problem — see
[`01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md`](../01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md).
Clarify what "unified" needs to support (reporting only, or operational systems writing back?).
Frame: deterministic matching first (shared unique IDs/emails), fuzzy/semantic matching for the
remainder, survivorship rules for conflicts, then an ongoing stewardship process so new records
stay resolved — not just a one-time cleanup. Name the risk of false merges (two different people
incorrectly merged into one record) vs. false non-merges (duplicates left unresolved) and how
you'd tune for the business's actual risk tolerance.

## Scenario 3 — Governance for a new NLP feature going into production

> "Your team wants to deploy a new NLP model that classifies incoming documents and automatically
> routes them. What governance and security steps would you insist on before go-live?"

**Outline:** Data classification/sensitivity review of the input documents, PII handling plan if
any (redaction/masking before logging), access control on who can see raw outputs, a human review
/ override path for low-confidence predictions (not fully automated with no escape valve),
monitoring for model drift/performance degradation over time, and a clear owner (steward)
accountable for the model's outputs once live — not just "it was deployed and forgotten."

## Scenario 4 — Evaluating a new technology (tests the "continuously evaluate emerging data
technologies" JD line directly)

> "A new embedding model claims 20% better accuracy than what you're using. How would you decide
> whether to adopt it?"

**Outline:** Don't just say yes to the better number. Check: is the benchmark relevant to your
actual data/domain (benchmark leaderboards often don't transfer), what's the cost/latency
trade-off at your inference volume, is there a migration cost (re-embedding an entire existing
corpus is expensive), and run a real A/B or offline eval on your own data before committing. This
answer demonstrates evaluation rigor, which is exactly what "continuously evaluate" is testing for.

## Practice log

| Scenario practiced | Date | What I'd improve next time |
|---|---|---|
| | | |
