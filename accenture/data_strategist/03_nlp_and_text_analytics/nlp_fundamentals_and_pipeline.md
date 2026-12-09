# NLP Fundamentals & Pipeline

> **Type:** Study notes

## Why interviewers ask this

This is the JD's one explicit **must-have** skill. Expect the deepest technical scrutiny here —
not "do you know what tokenization is" but "why did you choose this preprocessing step for this
problem, and what would break if you skipped it."

## The standard NLP pipeline (know each stage's purpose, not just its name)

```
Raw text
  → Cleaning (lowercasing, removing noise/HTML/special chars)
  → Tokenization (splitting into words/subwords)
  → Normalization (stemming/lemmatization)
  → Stopword removal (optional — depends on task)
  → Feature representation (BoW/TF-IDF, or embeddings for modern approaches)
  → Model (classical ML or neural/transformer)
  → Output (label, entities, embedding vector, generated text)
```

### Tokenization

Splitting text into units a model can process. Three levels, each with a trade-off:
- **Word-level**: simple, but struggles with out-of-vocabulary words and languages without clear
  word boundaries.
- **Character-level**: no OOV problem, but loses semantic chunking, longer sequences.
- **Subword-level** (BPE, WordPiece, SentencePiece) — what modern transformers (BERT, GPT) use.
  Balances vocabulary size and OOV handling by breaking rare words into frequent sub-pieces (e.g.,
  "unhappiness" → "un", "happi", "ness"). **Know this is the industry-standard answer when asked
  "how does a transformer tokenize text."**

### Normalization: stemming vs. lemmatization

- **Stemming**: crude rule-based truncation to a root form (e.g., "running" → "run", but also
  "university" → "univers" — not always a real word). Fast, imprecise.
- **Lemmatization**: dictionary/grammar-aware reduction to the actual base form (e.g., "better" →
  "good"). Slower, more accurate.
- Interview-ready trade-off: "I'd use stemming for speed on huge corpora where imprecision is
  tolerable (e.g., rough keyword search), lemmatization when semantic accuracy matters (e.g.,
  before feeding into a model where "better" and "good" should be treated as related)."

### Stopword removal — a classic trick question

Removing common words ("the", "is", "and") helps classical BoW/TF-IDF approaches by reducing
noise. **But** it should often be *skipped* for modern transformer-based approaches, because
stopwords carry syntactic/contextual signal that attention mechanisms use (e.g., "not good" vs.
"good" — removing "not" destroys meaning). Saying this unprompted is a strong signal you understand
when a technique applies and when it doesn't, rather than applying it by rote.

### Classical feature representations

- **Bag of Words (BoW)**: a document becomes a vector of word counts, ignoring order. Simple,
  loses all context.
- **TF-IDF (Term Frequency–Inverse Document Frequency)**: weights a word by how often it appears
  in a document, discounted by how common it is across *all* documents — so common words score
  low, distinctive words score high.
  ```python
  from sklearn.feature_extraction.text import TfidfVectorizer

  docs = [
      "data governance ensures trusted data",
      "nlp pipelines extract entities from text",
      "data quality depends on governance",
  ]
  vectorizer = TfidfVectorizer(stop_words="english")
  tfidf_matrix = vectorizer.fit_transform(docs)
  print(vectorizer.get_feature_names_out())
  print(tfidf_matrix.toarray())
  ```
- **N-grams**: contiguous sequences of N tokens (bigrams, trigrams) — captures some local word
  order ("data governance" as a unit) that plain BoW misses, at the cost of a much larger feature
  space.

### When classical (TF-IDF) vs. modern (embeddings/transformers) — the single most-asked trade-off question

| | TF-IDF / classical | Embeddings / transformers |
|---|---|---|
| Captures meaning/context | No — "bank" (river) vs "bank" (money) look identical | Yes — contextual |
| Data needed | Works well with small datasets | Large pretrained models, fine-tuning needs less labeled data than training from scratch |
| Compute cost | Very cheap | Higher (GPU often needed for training/fine-tuning, though inference with small models is cheap) |
| Interpretability | High — you can see exactly which words drove a score | Lower — vectors aren't human-readable |
| When to choose | Quick baseline, small/simple datasets, need interpretability, limited compute | Need semantic understanding, synonyms/paraphrase matching, state-of-the-art accuracy |

**Model answer when asked "would you always use a transformer?":** "No — I'd start with a TF-IDF
or simple classical baseline first, since it's fast, interpretable, and often good enough. I'd
only move to embeddings/transformers when I have evidence the task needs semantic understanding
that a bag-of-words approach can't capture, or when the baseline's accuracy isn't good enough."
This "baseline first" answer is exactly what a senior interviewer wants to hear — it shows
engineering judgment, not just tool familiarity.

## Interview questions and model answers

**Q: "Walk me through how you'd build a text classifier from scratch."**
> A: Clean → tokenize → (decide: TF-IDF baseline or embeddings, justify the choice per above) →
> train a classifier (Logistic Regression/SVM for TF-IDF; fine-tune a pretrained transformer for
> embeddings) → evaluate with precision/recall/F1 (see
> [`text_classification_ner_topic_modeling.md`](text_classification_ner_topic_modeling.md)) →
> iterate based on error analysis, not just the aggregate metric.

**Q: "What preprocessing would you skip, and why?"**
> Use the stopword-removal example above — shows judgment, not rote pipeline application.

**Q: "How do you handle multiple languages in a text pipeline?"** (relevant — JD mentions
cross-functional, consulting-style, possibly multilingual client data)
> A: Detect language early (a lightweight language-ID model), then either route to
> language-specific pipelines/models, or use a multilingual pretrained model (e.g.,
> multilingual BERT/XLM-R family) if cross-lingual consistency matters more than per-language
> peak accuracy.
