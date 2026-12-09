# Project Briefs — NLP x Data Governance

> **Type:** Template — copy or fill in directly

These are small, realistically buildable projects (a few evenings each) specifically chosen to sit
at the "NLP must-have" x "data strategist" intersection this JD is hiring for. Build one if you
have time before the interview; otherwise use these as structure for narrating *existing* projects
from your background, even if the original project wasn't framed this way.

## 1. PII redaction pipeline for free text

**What it demonstrates**: NER + data security principles, directly answering the JD's "text
analytics" + "data security" combination.

- Input: any free-text dataset (synthetic support tickets work fine — don't use real PII).
- Build: run an off-the-shelf NER model (e.g., spaCy) → detect PERSON/LOCATION/ORG spans → apply
  masking (replace with `[REDACTED_PERSON]` etc.) or pseudonymization (replace with a consistent
  token per unique entity, stored in a separate lookup) → output the redacted text.
- Stretch: add precision/recall evaluation against a small hand-labeled sample, and explicitly
  tune the detection threshold toward recall (per
  [`03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md`](../03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md)).
- Narrate as: "I built a redaction pipeline tuned for high recall because a missed PII entity is a
  compliance incident, while a false positive just costs an extra manual review."

## 2. Semantic search over a small internal document set

**What it demonstrates**: embeddings + semantic search, directly supporting "single source of
truth... translate information into action."

- Input: any small set of text documents (policy docs, FAQ pages, even your own notes from this
  prep folder).
- Build: chunk documents → embed with a sentence-transformer model → store vectors (even an
  in-memory list/FAISS index is fine) → embed a query → return top-k by cosine similarity.
- Stretch: compare results against plain keyword search on a query where phrasing differs from
  the source document, and be ready to show the difference live.
- Narrate as: "I built a small semantic search prototype to show a client-style stakeholder why
  keyword search fails when internal terminology isn't standardized across teams."

## 3. Unsupervised topic discovery on unlabeled feedback

**What it demonstrates**: topic modeling, and the "strategist" skill of turning unlabeled data
into an actionable taxonomy proposal.

- Input: any open dataset of short text reviews/feedback (or synthetic).
- Build: embed documents → cluster (HDBSCAN or k-means) → pull top representative terms/documents
  per cluster → propose a named taxonomy from the clusters.
- Narrate as: "I used this to propose a starting taxonomy for categorizing feedback before any
  governance team had defined official categories — then handed it off as a recommendation, not a
  final decision, since taxonomy ownership belongs with the business steward."

## 4. Data-quality + governance mini-framework (less code, more design — good if time is very
short)

**What it demonstrates**: can you design governance thinking, not just code.

- Deliverable: a one-page document (not code) proposing: data classification scheme (3-4
  sensitivity tiers), who owns what (owner/steward/custodian for one sample data domain, e.g.
  "customer feedback text"), 3 automated data-quality checks you'd run on it, and where NLP-based
  PII detection fits in the flow.
- Narrate as a design artifact you can literally show and walk through live in the interview.

## My build log

| Project | Started | Done | What I'd say about it in 60 seconds |
|---|---|---|---|
| 1. PII redaction | [ ] | [ ] | |
| 2. Semantic search | [ ] | [ ] | |
| 3. Topic discovery | [ ] | [ ] | |
| 4. Governance mini-framework | [ ] | [ ] | |
