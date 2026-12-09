# ETL/ELT, Pipeline Design, and Scalability

> **Type:** Study notes

## Why interviewers ask this

Direct JD lines: "Strong knowledge of data integration and data pipeline development" and
"Ability to work with large datasets and optimize data workflows for performance and
scalability."

## ETL vs. ELT

- **ETL (Extract, Transform, Load)**: transform data *before* loading into the target system.
  Traditional pattern for data warehouses — transformation happens in a separate processing layer.
- **ELT (Extract, Load, Transform)**: load raw data first, transform *inside* the target system
  (common with modern cloud warehouses/lakehouses that have cheap compute, e.g., using dbt on top
  of Snowflake/BigQuery). More flexible — raw data stays available for reprocessing if
  transformation logic changes or a bug is found.
- **Interview-ready trade-off**: "ELT keeps raw data available for reprocessing and leans on the
  warehouse's compute, which is the more common modern pattern when storage is cheap. ETL still
  makes sense when the target system can't or shouldn't handle heavy transformation, or when
  sensitive data must be cleaned/masked *before* it ever lands in the target (a governance-driven
  reason to prefer ETL for PII-heavy sources)."

## Pipeline components

1. **Ingestion**: batch (scheduled pulls/files) or streaming (Kafka, event streams).
2. **Transformation**: cleaning, joining, aggregating, (for text) the NLP pipeline stages from
   [`03_nlp_and_text_analytics/nlp_fundamentals_and_pipeline.md`](../03_nlp_and_text_analytics/nlp_fundamentals_and_pipeline.md).
3. **Orchestration**: scheduling and dependency management between pipeline steps — **Airflow**
   is the most commonly named tool; know it manages DAGs (Directed Acyclic Graphs) of tasks with
   retries, scheduling, and monitoring.
4. **Storage**: lands in a lake/warehouse/lakehouse (see
   [`01_data_strategy_and_governance/data_architecture_patterns.md`](../01_data_strategy_and_governance/data_architecture_patterns.md)).
5. **Monitoring/observability**: data-quality checks, pipeline failure alerting, SLA tracking.

## Tools landscape (name a few, be honest about hands-on depth)

- **Orchestration**: Airflow, Dagster, Prefect.
- **Transformation**: dbt (SQL-based transformation with version control/testing), Spark
  (distributed processing for very large datasets).
- **Streaming**: Kafka (event streaming backbone), Flink/Spark Structured Streaming (stream
  processing).
- **Integration/connectors**: Fivetran, Airbyte, or custom connectors for pulling from
  SaaS/databases.

## Optimizing for large datasets — the "scalability" ask in the JD

- **Partitioning**: splitting data (by date, region, key) so queries/jobs only scan relevant
  subsets instead of the whole dataset — the single highest-leverage optimization for most
  pipeline performance problems.
- **Parallelism / distributed processing**: tools like Spark split work across many machines;
  know the basic idea even without deep Spark internals — data is partitioned across workers,
  each processes its partition, results are combined (shuffle operations are the expensive part
  to watch for).
- **Incremental processing**: process only new/changed data since the last run instead of
  reprocessing everything — critical at scale, and a common interview probe ("how would you avoid
  reprocessing your entire 10TB dataset every night?").
- **Caching / materialized intermediate results**: avoid recomputing expensive transformations
  (e.g., embeddings for unchanged documents) on every run.
- **For NLP specifically**: embedding generation and model inference are often the most expensive
  pipeline step at scale — batch inference (processing many documents per GPU call instead of
  one-by-one) and caching embeddings for unchanged text are the two most common real-world
  optimizations to mention.

## Pipeline reliability

- **Idempotency**: re-running a pipeline step with the same input should produce the same result
  without side effects (e.g., duplicate rows) — critical for safe retries.
- **Retries with backoff**: transient failures (network blips, rate limits) should retry
  automatically rather than fail the whole pipeline.
- **Data quality gates**: a pipeline should be able to halt/alert if incoming data fails a
  validation check, rather than silently propagating bad data downstream — ties directly back to
  [`01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md`](../01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md).

## Interview questions and model answers

**Q: "How would you design a pipeline to process millions of unstructured documents daily for
NLP analysis?"**
> A: Ingest into a lake (bronze), partition by ingestion date, run cleaning/PII-detection in
> parallel (distributed, e.g., Spark or batched calls), generate embeddings/classifications in
> batched inference calls, cache embeddings for unchanged documents, land structured outputs in a
> queryable gold layer, orchestrate the whole thing with retries/idempotency via Airflow, and gate
> each stage with data-quality checks.

**Q: "A nightly pipeline job that used to take 20 minutes now takes 4 hours — how do you debug
it?"**
> A: Check for data volume growth, loss of partitioning/skewed partitions, a step that stopped
> being incremental (reprocessing everything), or a downstream system throttling/rate-limiting —
> walk through isolating which stage regressed before guessing at a fix.

**Q: "ETL or ELT for a client with strict PII requirements on raw source data?"**
> A: Lean ETL (or at least mask/redact before landing in the shared warehouse) — the governance
> requirement to control exposure of raw PII outweighs ELT's flexibility benefit in that case.
