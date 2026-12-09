# LLMs and Modern NLP for a Data Strategist

> **Type:** Study notes

## Why interviewers ask this

The JD's responsibilities include "Continuously evaluate emerging data technologies and recommend
improvements to existing data architectures." LLMs are the obvious "emerging technology" an
interviewer will probe — and specifically, they'll want to know you can reason about LLMs **as a
strategist**, not just as a user who's called an API.

## Where LLMs fit into a data strategist's actual toolkit

- **Unstructured-data extraction at scale**: using an LLM (zero-/few-shot) to extract structured
  fields from free text (contracts, support tickets, emails) when you don't have enough labeled
  data to fine-tune a smaller classifier/NER model. Trade-off: faster to stand up, but higher
  per-inference cost and less predictable/auditable than a fine-tuned model.
- **Data catalog / metadata enrichment**: generating human-readable descriptions of tables/fields,
  or classifying datasets by sensitivity, using an LLM over schema + sample data — directly
  supports governance tooling.
- **RAG over enterprise documents** (see
  [`embeddings_transformers_and_semantic_search.md`](embeddings_transformers_and_semantic_search.md))
  — "translate information into action" in literal practice: retrieve the right governed
  documents, generate a grounded answer.
- **Synthetic data generation** for testing pipelines without exposing real PII.

## When an LLM is the wrong tool (a senior-sounding answer to have ready)

- When you need **deterministic, auditable** classification (e.g., a regulatory compliance
  decision) — a fine-tuned classifier with known precision/recall is more defensible than an LLM
  whose exact reasoning you can't fully trace.
- When latency/cost at high volume matters — a small fine-tuned model is far cheaper per-call than
  an LLM API at scale.
- When the task is narrow and you already have labeled data — a classical or fine-tuned model will
  usually outperform a general LLM on a narrow task anyway, for less cost.

**Model answer**: "I wouldn't reach for an LLM by default. I'd use one when labeled data is scarce,
the task requires broad language understanding a smaller model can't match, or the output feeds a
human reviewer rather than an automated decision. For high-volume, well-defined, compliance-
sensitive classification, I'd still prefer a fine-tuned, auditable model."

## Governance and risk implications of LLMs (this is the real differentiator)

This is where "Data Strategist" and "NLP" genuinely intersect, and it's the question most
NLP-only candidates fumble:

- **Hallucination risk**: LLMs can generate plausible-sounding but false information. In a data
  strategy context, this means LLM outputs used for data classification, entity extraction, or
  catalog metadata need validation/human review before being trusted as "single source of truth" —
  you can't blindly pipe LLM output into a governed system.
- **Data residency / third-party processing risk**: sending text containing PII to an external
  LLM API may itself violate governance/compliance policy (see
  [`02_data_security_and_compliance/data_security_governance_and_compliance.md`](../02_data_security_and_compliance/data_security_governance_and_compliance.md))
  unless a proper data-processing agreement and residency guarantees are in place, or the model is
  self-hosted.
- **Guardrails**: strategy work increasingly includes defining *policy* for how/when LLMs may be
  used on an org's data — e.g., "no raw customer PII leaves the VPC to an external LLM API without
  redaction first." Being able to say this unprompted signals you think like a strategist, not
  just an engineer who "uses AI."
- **Prompt injection / data leakage**: if an LLM is used over a RAG index containing
  sensitivity-tagged documents, access controls must still apply at retrieval time — a common
  real failure mode is a RAG system retrieving and exposing restricted documents to a user who
  wouldn't have access via normal channels. Worth mentioning as a concrete risk you'd check for.

## Prompt engineering — the basics, briefly

- **Zero-shot**: ask the model to do the task with just an instruction, no examples.
- **Few-shot**: provide a handful of input/output examples in the prompt to steer format/behavior.
- **Chain-of-thought**: ask the model to reason step by step before answering — improves accuracy
  on multi-step reasoning tasks.
- Know this exists and the names; a data-strategist interview is unlikely to go deep into prompt
  engineering mechanics, but may check you're not a complete stranger to it.

## Interview questions and model answers

**Q: "How would you evaluate whether to adopt LLMs into an existing data pipeline?"**
> A: "I'd weigh it against the existing solution on accuracy, cost per inference at expected
> volume, latency, and auditability — then separately assess governance risk: does any text
> contain PII that can't leave a controlled environment, and do we have a review step before LLM
> output feeds anything automated. I wouldn't adopt it just because it's new."

**Q: "What's a risk of using an LLM for data classification in a regulated environment?"**
> Hallucination + lack of auditable reasoning — a wrongly classified sensitive field could escape
> required controls, and you can't always explain *why* the model classified it that way, which
> matters for audit/compliance defensibility.

**Q: "What emerging data/NLP technology are you excited about, and why?"**
> Pick something real and be specific about the *trade-off*, not just enthusiasm — e.g., smaller
> efficient embedding models enabling on-device/low-cost semantic search, or retrieval-augmented
> generation reducing hallucination for enterprise knowledge-base use cases. Avoid a vague "AI is
> amazing" answer.
