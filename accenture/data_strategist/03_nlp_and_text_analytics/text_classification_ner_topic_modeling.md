# Text Classification, NER, and Topic Modeling

> **Type:** Study notes

## Why interviewers ask this

The JD says "text analytics" explicitly. These three techniques are what "text analytics" means
in practice, and each one maps to a real governance/business use case you should be ready to name.

## Text classification

Assigning a predefined label to a document (sentiment, topic category, support-ticket priority,
PII-risk flag).

**Two approaches, know when to choose each:**
- **Classical**: TF-IDF features + Logistic Regression/SVM/Naive Bayes. Fast, interpretable,
  works with small labeled datasets.
- **Modern**: fine-tune a pretrained transformer (e.g., BERT) on labeled examples, or use
  zero-/few-shot classification with an LLM when labeled data is scarce.

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

texts = ["refund my order please", "the app keeps crashing", "I love this product"]
labels = ["billing", "bug", "praise"]

vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(texts)
clf = LogisticRegression().fit(X, labels)

new_text = vectorizer.transform(["please process my refund"])
print(clf.predict(new_text))  # -> ['billing']
```

**Business use case to cite**: automated routing/tagging of support tickets, or flagging
documents by sensitivity category for a data catalog (ties directly into
[`data_governance_frameworks.md`](../01_data_strategy_and_governance/data_governance_frameworks.md)).

## Named Entity Recognition (NER)

Identifying and labeling spans of text as entities: PERSON, ORGANIZATION, LOCATION, DATE, and
custom types (e.g., ACCOUNT_NUMBER, PRODUCT_SKU).

- Classical approach: CRF (Conditional Random Fields) on hand-crafted features.
- Modern approach: fine-tuned transformer with a token-classification head (e.g., BERT-based
  NER), or a dedicated library (spaCy's NER pipeline) for fast, good-enough-for-production results
  without training your own model.

```python
# Conceptual example using spaCy-style API
# doc = nlp("John Smith works at Accenture in Bengaluru.")
# for ent in doc.ents:
#     print(ent.text, ent.label_)
# -> John Smith PERSON | Accenture ORG | Bengaluru GPE
```

**Business use case to cite — the single most relevant one for this JD**: PII detection in free
text, for compliance/redaction pipelines. See
[`02_data_security_and_compliance/data_security_governance_and_compliance.md`](../02_data_security_and_compliance/data_security_governance_and_compliance.md).
Have this answer ready verbatim-ish: "NER is how you turn 'we have a data security policy' into
something enforceable on unstructured text — you can't apply a masking rule to a free-text field
unless you first detect *where* in the text the sensitive entity is."

## Topic modeling

Discovering latent themes across a corpus **without** predefined labels (unsupervised) — useful
when you don't know the categories in advance.

- **LDA (Latent Dirichlet Allocation)**: classical probabilistic approach — treats each document
  as a mixture of topics, each topic as a distribution over words. Interpretable (you get
  top-words-per-topic), but needs you to choose the number of topics upfront and works on
  word-count statistics, missing semantic nuance.
- **BERTopic / embedding-based clustering**: embed documents (see
  [`embeddings_transformers_and_semantic_search.md`](embeddings_transformers_and_semantic_search.md)),
  cluster the embeddings (e.g., HDBSCAN), then extract representative terms per cluster. Captures
  semantic similarity better than LDA, more modern default answer.

**Business use case to cite**: discovering emerging themes in unlabeled customer feedback or
survey free-text before anyone has defined a taxonomy — directly useful for a strategist deciding
*what* governance categories or dashboards to even build.

## Sentiment analysis (a specific, common case of classification)

Classifying text polarity (positive/negative/neutral) or finer-grained emotion. Same
classical-vs-modern trade-off as general classification applies. Worth knowing: **aspect-based
sentiment analysis** (sentiment per specific aspect — e.g., "the food was great but service was
slow" → positive on food, negative on service) as a more sophisticated answer if asked to go
deeper.

## Evaluation metrics — know these cold, they get probed constantly

| Metric | Formula (intuition) | When it matters most |
|---|---|---|
| **Precision** | Of predicted positives, how many were correct? | When false positives are costly (e.g., flagging non-PII as PII triggers unnecessary redaction) |
| **Recall** | Of actual positives, how many did we catch? | When false negatives are costly (e.g., **missing real PII is a compliance risk** — recall matters more here) |
| **F1 score** | Harmonic mean of precision and recall | Balanced single metric when both matter |
| **Confusion matrix** | Full breakdown of TP/FP/TN/FN | Diagnosing *what kind* of errors a model makes |

**Model answer for a strong, role-specific point**: "For a PII-detection NER model feeding a
compliance pipeline, I'd tune the threshold to favor recall over precision — a missed PII entity
is a compliance incident, while a false positive just means an extra manual review. That's a
business-risk decision, not just a modeling one."

## Interview questions and model answers

**Q: "How would you detect PII in unstructured customer feedback text?"**
> A: NER model (fine-tuned or off-the-shelf) tagging PERSON/LOCATION/custom entity types, tuned
> for high recall, feeding a masking/redaction step before the text is stored or analyzed further.

**Q: "How would you discover what topics customers are complaining about without predefined
categories?"**
> A: Topic modeling (LDA or embedding-based clustering) on the unlabeled free text, then review
> top terms/representative documents per cluster with a domain expert to name/validate the topics
> before building any downstream dashboard or taxonomy.

**Q: "A classifier has 95% accuracy — is that good?"**
> A classic trap question. Answer: "Depends entirely on class balance — if 95% of examples are
> the majority class, a model that always predicts that class gets 95% accuracy while being
> useless. I'd look at precision/recall/F1 per class, and the confusion matrix, not accuracy
> alone."
