# Embeddings, Transformers, and Semantic Search

> **Type:** Study notes

## Why interviewers ask this

The JD names "semantic understanding techniques" explicitly as a must-have, right next to "text
analytics." This is the technical core of modern NLP and the area most likely to get deep
follow-up questions if your resume mentions any model newer than TF-IDF.

## Word embeddings: static vs. contextual

- **Static embeddings (word2vec, GloVe)**: each word gets exactly one fixed vector, regardless of
  context. Problem: "bank" has the same vector in "river bank" and "bank account." Learned via
  co-occurrence statistics (words that appear in similar contexts get similar vectors).
- **Contextual embeddings (BERT and successors)**: the same word gets a *different* vector
  depending on surrounding context, because the model processes the whole sentence at once. This
  is the key upgrade that made modern NLP work well, and it's the answer to "why not just use
  word2vec" if asked.

## Transformers and self-attention — explain the intuition, not just the name

A transformer processes a sequence by letting every token "look at" every other token and decide
how much to weight each one — this is **self-attention**. Intuition to give in an interview:

> "In the sentence 'The animal didn't cross the street because it was too tired,' the word 'it'
> needs to resolve to 'animal,' not 'street.' Self-attention lets the model learn, for each word,
> which other words in the sentence matter most for understanding it — assigning higher attention
> weight to 'animal' than to 'street' when processing 'it.' Stacking many of these attention
> layers (plus feed-forward layers) is what makes up a transformer encoder/decoder."

You do **not** need to derive the Q/K/V matrix math unless pushed — most data-strategist-level
interviews want the intuition and the "why it matters" (context-sensitivity, parallelizable
training unlike RNNs), not a from-scratch derivation. If pushed further: attention computes a
weighted sum of "Value" vectors, where weights come from comparing a "Query" vector (current
token) against "Key" vectors (all tokens) via a similarity score (dot product), scaled and passed
through softmax.

## Semantic search — the practical application that matters most for this role

Traditional keyword search matches exact words. **Semantic search** matches *meaning*: a query for
"how to cancel my subscription" should match a document titled "terminate recurring billing" even
though they share almost no words. This directly supports the JD's "single source of truth...
translate information into action" language — semantic search is how you make a large governed
data/document catalog actually *findable*.

### How it works

1. Convert both the query and every document/chunk into an embedding vector using a (usually
   pretrained) embedding model.
2. Store document vectors in a vector index/database.
3. At query time, embed the query and find the nearest document vectors by similarity.

```python
import numpy as np

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

# Pretend these came from an embedding model (e.g. sentence-transformers)
doc_vectors = {
    "cancel_subscription_policy": np.array([0.12, 0.98, 0.05]),
    "refund_policy": np.array([0.10, 0.95, 0.20]),
    "data_retention_policy": np.array([0.90, 0.10, 0.30]),
}
query_vector = np.array([0.15, 0.97, 0.08])  # "how do I terminate my recurring billing"

ranked = sorted(
    doc_vectors.items(),
    key=lambda kv: cosine_similarity(query_vector, kv[1]),
    reverse=True,
)
print(ranked)  # cancel_subscription_policy ranks highest despite no shared keywords
```

In practice, embeddings come from a model like `sentence-transformers` (e.g.
`all-MiniLM-L6-v2`) or an API embedding endpoint, and the nearest-neighbor search runs in a vector
database (e.g., FAISS, Pinecone, pgvector, Elasticsearch's vector search) rather than a Python
dict — but the concept is identical.

### Cosine similarity vs. other distance metrics

- **Cosine similarity**: measures the angle between vectors, ignoring magnitude — most common for
  text embeddings, since it's robust to document-length effects.
  - **Euclidean distance**: sensitive to magnitude, used less often for normalized text embeddings.
  - **Dot product**: equivalent to cosine similarity if vectors are normalized — some vector DBs
    default to this for speed.

## RAG (Retrieval-Augmented Generation) — worth knowing at a conceptual level

Combines semantic search with an LLM: retrieve the most relevant document chunks for a query
(semantic search), then feed them into an LLM prompt so it generates an answer grounded in
retrieved facts instead of relying only on what it memorized during training. Directly relevant
to "translate information into action" — see
[`llms_and_modern_nlp_for_data_strategy.md`](llms_and_modern_nlp_for_data_strategy.md) for the
governance implications.

## Interview questions and model answers

**Q: "What's the difference between word2vec and BERT embeddings?"**
> See "static vs. contextual" above — the one-line answer: "word2vec gives one vector per word
> regardless of context; BERT gives a different vector for the same word depending on the
> sentence it's in."

**Q: "How would you build a semantic search feature over a document corpus?"**
> Walk the pipeline above: chunk documents → embed chunks → store in a vector index → embed
> incoming query → nearest-neighbor retrieval → (optionally) rerank top results with a more
> expensive model before returning.

**Q: "Why would you choose semantic search over keyword search for a client's internal
knowledge base?"**
> A: "Keyword search fails when users phrase queries differently than the source documents —
> synonyms, paraphrasing, different terminology across teams. Semantic search matches by meaning,
> which matters a lot for enterprise knowledge bases where terminology isn't standardized across
> departments — which loops back directly to the 'single source of truth' problem in data
> strategy."
