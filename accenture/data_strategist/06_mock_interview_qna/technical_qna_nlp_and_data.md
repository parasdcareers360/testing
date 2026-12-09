# Mock Technical Q&A — NLP + Data Strategy Combined

> **Type:** Study notes

> Drill these out loud, not silently. If you can't say the answer fluently in under 60-90 seconds,
> you don't know it well enough yet — go back to the linked deep-dive file.

## NLP

1. **"What's the difference between stemming and lemmatization, and when would you use each?"**
   → [`03_nlp_and_text_analytics/nlp_fundamentals_and_pipeline.md`](../03_nlp_and_text_analytics/nlp_fundamentals_and_pipeline.md)
2. **"Why might you skip stopword removal for a transformer-based model but keep it for a TF-IDF
   model?"** → same file.
3. **"Explain self-attention to a non-technical stakeholder."** →
   [`embeddings_transformers_and_semantic_search.md`](../03_nlp_and_text_analytics/embeddings_transformers_and_semantic_search.md)
4. **"How would you build a semantic search feature over 100,000 internal documents?"** → same
   file.
5. **"What's the difference between word2vec and BERT-style embeddings?"** → same file.
6. **"How would you detect PII hidden in free-text customer support tickets?"** →
   [`text_classification_ner_topic_modeling.md`](../03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md)
7. **"When would you use topic modeling instead of text classification?"** → same file.
8. **"A sentiment classifier reports 95% accuracy — are you satisfied? Why or why not?"** → same
   file.
9. **"Would you use an LLM or a fine-tuned classifier for high-volume, compliance-sensitive
   document classification? Why?"** →
   [`llms_and_modern_nlp_for_data_strategy.md`](../03_nlp_and_text_analytics/llms_and_modern_nlp_for_data_strategy.md)
10. **"What's a governance risk of sending customer text data to a third-party LLM API?"** → same
    file.

## Data strategy / governance / security

11. **"What's the difference between a data owner and a data steward?"** →
    [`01_data_strategy_and_governance/data_governance_frameworks.md`](../01_data_strategy_and_governance/data_governance_frameworks.md)
12. **"Centralized, decentralized, or federated governance — which would you recommend to a large
    multi-division client, and why?"** → same file.
13. **"When would you recommend a data lake over a data warehouse?"** →
    [`data_architecture_patterns.md`](../01_data_strategy_and_governance/data_architecture_patterns.md)
14. **"Walk me through the medallion (bronze/silver/gold) architecture using an NLP pipeline as
    the example."** → same file.
15. **"What's the difference between anonymization and pseudonymization?"** →
    [`02_data_security_and_compliance/data_security_governance_and_compliance.md`](../02_data_security_and_compliance/data_security_governance_and_compliance.md)
16. **"What is the principle of least privilege, and how does it apply to a data pipeline you've
    built?"** → same file.
17. **"How would you build a 'single customer view' (golden record) across CRM, billing, and
    support systems?"** →
    [`mdm_single_source_of_truth_and_data_quality.md`](../01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md)
18. **"Name the six data quality dimensions."** → same file.

## Pipelines and scale

19. **"ETL or ELT — which would you default to, and when would you choose the other?"** →
    [`04_data_integration_and_pipelines/etl_pipelines_and_scalable_data_workflows.md`](../04_data_integration_and_pipelines/etl_pipelines_and_scalable_data_workflows.md)
20. **"A nightly batch job that processes a growing text dataset keeps getting slower — what do
    you check first?"** → same file.
21. **"What does partitioning buy you, and what's the risk of getting it wrong (skew)?"** → same
    file.

## Rapid-fire self-check (answer in one sentence each, no peeking)

- [ ] TF-IDF vs. embeddings — core difference?
- [ ] Precision vs. recall — which matters more for PII detection, and why?
- [ ] Golden record — what problem does it solve?
- [ ] RBAC vs. ABAC — core difference?
- [ ] Batch vs. streaming — default choice, and when to override it?
- [ ] Data lake vs. lakehouse — what does the lakehouse add?
- [ ] Hallucination risk — why does it matter specifically for governed data classification?

## Tracker

| Question # | Confident? | Notes to self |
|---|---|---|
| 1 | [ ] | |
| 2 | [ ] | |
| ... | [ ] | |
