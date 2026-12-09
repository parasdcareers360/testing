# NLP YouTube Playlist Tracker

> **Type:** Template — copy or fill in directly

Primary course: **codebasics — "NLP Tutorial For Beginners In Python"**
Full playlist: https://www.youtube.com/playlist?list=PLeo1K3hjS3uuvuAXhYjV2lMEShq2UYSwX

Workflow: watch one episode → come back and explain it in your own words in chat → Claude checks
it against the concept files in this folder and flags anything missing/wrong → move to next
episode.

## Workflow (revised — YouTube playlist pages are JS-rendered, so links can't be reliably
## auto-verified one by one; the user watches in-playlist order and reports the title back)

1. Open the full playlist link above and let YouTube auto-advance in order.
2. After each video, tell Claude the **title on screen** (and optionally what you took from it).
3. Claude confirms it against the topic roadmap below (sourced from codebasics' official
   `nlp-tutorials` GitHub repo folder structure — a reliable, verified ordering) and explains the
   topic here so you can check your understanding before moving on.

## Topic roadmap (verified from https://github.com/codebasics/nlp-tutorials folder order)

| # | Topic | Watched | Explained back | Notes |
|---|---|---|---|---|
| 1 | Introduction (what is NLP, applications, history) | [x] | [x] | link verified: https://www.youtube.com/watch?v=R-AG4-qZs1A |
| 2 | Regex for NLP | [ ] | [ ] | link verified: https://www.youtube.com/watch?v=lK9gx4q_vfI |
| 3 | NLTK vs spaCy | [ ] | [ ] | link not independently verified — confirm title when watched |
| 4 | Tokenization | [ ] | [ ] | |
| 5 | spaCy language processing pipeline | [ ] | [ ] | |
| 6 | Stemming & Lemmatization | [ ] | [ ] | |
| 7 | POS tagging | [ ] | [ ] | |
| 8 | NER (Named Entity Recognition) | [ ] | [ ] | |
| 9 | Bag of Words | [ ] | [ ] | |
| 10 | Stop Words | [ ] | [ ] | |
| 11 | Bag of N-grams | [ ] | [ ] | |
| 12 | TF-IDF | [ ] | [ ] | |
| 13 | Word Vectors — spaCy (overview → text classification) | [ ] | [ ] | |
| 14 | Word Vectors — gensim (overview → text classification) | [ ] | [ ] | |
| 15 | FastText (overview → classification) | [ ] | [ ] | |
| 16 | End-to-end chatbot project | [ ] | [ ] | |

Also seen in early search results but not yet placed precisely in this topic order: "Three
Categories of Techniques for NLP" (https://www.youtube.com/watch?v=nknYY32RGXQ), "NLP Tasks"
(https://www.youtube.com/watch?v=In7jB8TUGPA), "NLP Pipeline"
(https://www.youtube.com/watch?v=S3EId9uatxI) — likely concept-only episodes interleaved early in
the series, alongside the code-along topics above. Confirm their position when you reach them.

## Rule for adding new episodes

Don't guess a video URL or title from memory. Confirm the real title from what's on screen (user
reports it) or from a search result that explicitly names the codebasics channel before recording
it here as verified.

## Cross-reference — concept files to check each episode against

- Ep 1 (Introduction) → general NLP motivation; cross-check against the "why interviewers ask
  this" framing in [`nlp_fundamentals_and_pipeline.md`](nlp_fundamentals_and_pipeline.md).
- Regex / pipeline / categories-of-techniques episodes →
  [`nlp_fundamentals_and_pipeline.md`](nlp_fundamentals_and_pipeline.md) (pipeline stages,
  classical vs. modern techniques).
- Later embeddings/Word2Vec/transformer episodes (once we reach them in the playlist) →
  [`embeddings_transformers_and_semantic_search.md`](embeddings_transformers_and_semantic_search.md).
- Classification/NER/topic-modeling episodes →
  [`text_classification_ner_topic_modeling.md`](text_classification_ner_topic_modeling.md).
