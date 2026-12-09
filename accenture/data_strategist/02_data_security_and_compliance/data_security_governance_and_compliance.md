# Data Security, Governance & Compliance

> **Type:** Study notes

## Why interviewers ask this

Direct JD line: "Familiarity with data security principles and data governance frameworks" and
"Monitor and assess data governance policies to ensure compliance and security standards are
met." For an NLP-focused candidate, this section matters even more because **text data is one of
the riskiest PII surfaces** — free text hides names, addresses, health info, and financial details
in ways structured columns don't.

## Core data security principles

- **Encryption at rest and in transit** — data is encrypted on disk/storage and while moving
  across networks (TLS). Know the phrase even if you haven't configured it yourself.
- **Access control**:
  - **RBAC (Role-Based Access Control)** — permissions tied to a role (e.g., "analyst" can read,
    "admin" can write).
  - **ABAC (Attribute-Based Access Control)** — permissions evaluated dynamically against
    attributes (user department, data sensitivity tag, time of day) — more flexible, more complex.
  - **Principle of least privilege** — grant the minimum access needed, nothing more; the single
    most commonly cited security principle in interviews.
- **Data masking / anonymization / pseudonymization / tokenization** — distinct techniques, don't
  conflate them:
  - **Masking**: obscuring part of a value for display (e.g., showing only last 4 digits of a card
    number).
  - **Anonymization**: irreversibly removing identifying information so the data can no longer be
    traced to a person (often reduces data utility).
  - **Pseudonymization**: replacing identifiers with a reversible token/key kept separately —
    reduces risk while preserving re-identifiability for authorized use (this is what most
    "production-safe" PII handling in pipelines actually uses, including for text/NLP data).
  - **Tokenization**: substituting a sensitive value with a non-sensitive token that maps back via
    a secure lookup — common for payment data.
- **Data classification** — tagging data by sensitivity (e.g., Public / Internal / Confidential /
  Restricted) so that security and access controls can be applied consistently and automatically.

## Compliance frameworks worth naming

- **GDPR (EU)** — the most commonly referenced framework globally in interviews; know: right to
  access/erasure, data minimization, lawful basis for processing, breach-notification
  requirements, and that it applies to EU residents' data regardless of where the processing
  company is based.
- **India's DPDP Act, 2023 (Digital Personal Data Protection Act)** — directly relevant for a
  Bengaluru-based role; know it exists, covers consent-based processing of personal data of Indian
  residents, and introduces concepts like "Data Fiduciary" (the org responsible for processing)
  and "Data Principal" (the individual). You don't need case-law depth — naming it unprompted
  signals strong local relevance.
- **HIPAA (US healthcare)** — mention only if your background/target account is healthcare-related.
- General pattern interviewers look for: you understand compliance isn't a checkbox — it shapes
  architecture decisions (e.g., data residency requirements constraining which cloud region you
  can use, consent requirements constraining what you can train a model on).

## PII in unstructured text — the specific intersection this role is hiring for

This is the single highest-leverage talking point for this JD, because it sits exactly at
"NLP must-have" ∩ "data security must-have":

- Structured databases have known PII columns (SSN, email) that are easy to flag and protect.
  **Free text is much harder** — a support ticket, a chat transcript, or a scanned document can
  contain a name, address, or health detail anywhere in an unstructured sentence.
- **NER-based PII detection**: Named Entity Recognition models (see
  [`03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md`](../03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md))
  can be applied specifically to flag PERSON, LOCATION, ORG, and custom entity types (e.g.
  account numbers) inside free text before it's stored, logged, or used for analytics/training.
- **Redaction pipelines**: a common real pattern is run text through an NER/PII-detection model →
  mask or pseudonymize detected spans → only the redacted version flows downstream to logging,
  analytics, or model training. This directly answers "how would you apply data security
  principles to an NLP pipeline" if asked.
- **Risk of using LLMs on sensitive text**: sending raw customer text to a third-party LLM API can
  itself be a compliance violation if the text contains PII and there's no data-processing
  agreement in place — a strong, senior-sounding point to raise if LLMs come up (see
  [`llms_and_modern_nlp_for_data_strategy.md`](../03_nlp_and_text_analytics/llms_and_modern_nlp_for_data_strategy.md)).

## Interview questions and model answers

**Q: "How would you ensure a text-analytics pipeline is compliant with data security policy?"**
> A: "Classify the text source's sensitivity up front, run PII detection (NER-based) as an early
> pipeline stage before any data is persisted or sent to external services, apply masking or
> pseudonymization to detected spans, and log/audit what was detected and redacted so there's a
> compliance trail. I'd also check whether any downstream step (e.g., calling a third-party LLM
> API) introduces a new data-residency or processing-agreement concern."

**Q: "What's the difference between anonymization and pseudonymization, and when would you use
each?"**
> See definitions above — the key interview signal is knowing pseudonymization is reversible
> (useful when you need to re-link data later under authorization) and anonymization isn't
> (useful when you need to permanently remove risk, e.g., for a public dataset release).

**Q: "What do you know about data privacy regulations relevant to this role?"**
> Name GDPR and DPDP explicitly (per above) — for a Bengaluru role, naming DPDP shows you did
> real homework, not just generic "GDPR" name-dropping.
