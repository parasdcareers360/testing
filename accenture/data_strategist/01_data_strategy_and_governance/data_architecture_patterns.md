# Data Architecture Patterns

> **Type:** Study notes

## Why interviewers ask this

The JD asks you to "create a unified data architecture that ensures data integrity and security,
enabling seamless access to reliable data sources." This section gives you the vocabulary to talk
architecture at a level appropriate for a strategist (patterns and trade-offs), not a platform
engineer (specific cluster configs).

## Storage pattern comparison

| Pattern | What it is | Best for | Weakness |
|---|---|---|---|
| **Data Warehouse** | Structured, schema-on-write, optimized for SQL/BI queries | Reporting, BI dashboards, well-defined structured data | Expensive/rigid for unstructured or fast-changing data (e.g., raw text) |
| **Data Lake** | Raw, schema-on-read storage of structured + unstructured data (object storage) | Storing raw text/logs/documents cheaply before processing — relevant for NLP source data | Easy to turn into a "data swamp" without governance/cataloging |
| **Data Lakehouse** | Lake storage + warehouse-like transactional/query layer on top (e.g., Delta Lake, Iceberg) | Combining raw unstructured sources with governed, queryable structured layers | Still maturing tooling vs. decades-old warehouse tech |
| **Data Mesh** | Decentralized — domain teams own and serve their own "data products" via common standards, instead of one central team owning everything | Large orgs where one central team is a bottleneck | Needs strong federated governance (see [`data_governance_frameworks.md`](data_governance_frameworks.md)) to avoid chaos |

## The medallion architecture (bronze/silver/gold) — worth knowing cold

A common pattern for organizing a lake/lakehouse, and a good framework to describe *any* pipeline
you've built, including NLP ones:

```mermaid
flowchart LR
    A[Bronze: raw, as-ingested<br/>e.g. raw text documents] --> B[Silver: cleaned, validated,<br/>conformed — e.g. normalized text,<br/>deduped, PII-flagged]
    B --> C[Gold: business-ready,<br/>aggregated — e.g. extracted entities,<br/>topic labels, embeddings table]
```

This maps cleanly onto an NLP pipeline: bronze = raw scraped/ingested text, silver = cleaned +
tokenized + PII-checked text, gold = classified/labeled/embedded output ready for a downstream
application or dashboard. Using this framing in an interview signals architecture fluency.

## Batch vs. streaming

- **Batch**: process data in scheduled chunks (hourly/daily). Simpler, cheaper, fine when
  near-real-time isn't required.
- **Streaming**: process data continuously as it arrives (e.g., Kafka + a stream processor).
  Needed when decisions must happen within seconds/minutes (fraud detection, live chat
  moderation/classification).
- Interview-ready trade-off line: "I'd default to batch unless there's a specific latency
  requirement driving the business case for streaming — streaming adds real operational
  complexity (backpressure, exactly-once semantics, state management) that isn't worth it without
  a reason."

## Data modeling basics (for the structured side)

- **Star schema**: central fact table (events/transactions) + surrounding dimension tables
  (who/what/when) — standard for BI/warehouse reporting.
- **3NF (normalized)**: minimizes redundancy, common in transactional (OLTP) systems — good for
  write-heavy, consistency-critical systems, worse for ad hoc analytical queries.
- Know when to say "I'd normalize for the transactional source system, denormalize/star-schema for
  the analytical layer" — this exact pattern-matching is a common interview probe.

## Interview questions and model answers

**Q: "When would you choose a data lake over a data warehouse?"**
> A: "When the data is unstructured or schema is unknown/evolving upfront — raw text, logs,
> documents, images — or when I want to store everything cheaply now and decide the analytical
> schema later. I'd still want a warehouse (or a lakehouse's structured layer) for the governed,
> query-ready outputs that come out the other end of processing."

**Q: "How would you architect a pipeline that ingests unstructured text and makes it usable for
the business?"**
> A: Walk through bronze→silver→gold explicitly: ingest raw documents into a lake (bronze), run
> cleaning/PII-detection/normalization (silver), run NLP extraction (entities, classification,
> embeddings) and land structured, governed outputs in a queryable layer (gold) that BI tools or
> downstream apps consume.

**Q: "What is data mesh, and would you recommend it to a client?"**
> A: Give the definition, then a real trade-off: "I'd only recommend it where a single central
> data team has become a provable bottleneck across many autonomous domains — it trades
> centralized simplicity for organizational scalability, and it fails without strong federated
> governance standards already in place."
