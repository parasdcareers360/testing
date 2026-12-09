# MDM, Single Source of Truth, and Data Quality

> **Type:** Study notes

## Why interviewers ask this

This is a direct lift from the JD summary: "a single source of truth for all data, helping them
translate information into action." This is exactly what Master Data Management (MDM) and data
quality disciplines exist to deliver.

## What "single source of truth" actually means

Most enterprises have the same real-world entity (a customer, a product, a vendor) represented
differently across multiple systems — CRM, billing, support, marketing — often with inconsistent
IDs, spellings, and attributes. "Single source of truth" means establishing one authoritative,
trusted version of that entity (the **golden record**) that all systems can reference.

## Master Data Management (MDM) core concepts

- **Master data** — the core business entities referenced across many systems (customer, product,
  employee, vendor, location) — as opposed to transactional data (orders, events) or reference
  data (static lookup lists like country codes).
- **Golden record** — the single, trusted, merged version of an entity after reconciling
  duplicates/conflicts across source systems.
- **Entity resolution / matching** — the technical process of deciding that "J. Smith" in system A
  and "John Smith" in system B are the same person. This ranges from deterministic rules
  (exact match on a unique ID) to probabilistic/fuzzy matching (string similarity, blocking
  techniques) — and increasingly, **embedding-based similarity** for messy free-text identifiers,
  which is a natural bridge to your NLP background.
- **Survivorship rules** — when two records conflict (different phone numbers for the same
  customer), rules decide which value "wins" in the golden record (e.g., most recently updated,
  most trusted source system).

## Data quality dimensions (name these cold — a classic interview checklist)

| Dimension | Question it answers |
|---|---|
| **Accuracy** | Does the value reflect reality? |
| **Completeness** | Are required fields populated? |
| **Consistency** | Does the same fact agree across systems? |
| **Timeliness** | Is the data current enough to act on? |
| **Validity** | Does the value conform to expected format/rules (e.g., valid email pattern)? |
| **Uniqueness** | Is each real-world entity represented exactly once (no duplicates)? |

## How this connects to NLP (make this connection explicitly in interviews)

- **Fuzzy/semantic matching for entity resolution**: text embeddings can match entity names that
  differ in spelling/format/language far better than exact-string rules — e.g., matching "Intl
  Business Machines" to "IBM Corp" using semantic similarity rather than brittle regex rules.
- **Data quality on unstructured fields**: classical data-quality dimensions (completeness,
  validity) are easy to check on structured columns but much harder on free text — this is where
  NLP techniques (classification, NER) extend data-quality monitoring into unstructured data,
  which is exactly the gap this JD is hiring to close.
- **Semantic search over a data catalog** makes "finding the single source of truth" practically
  possible at scale — rather than relying on people already knowing the exact table/field name.

## Interview questions and model answers

**Q: "How would you design a process to create a single customer view across multiple systems?"**
> A: Walk the pipeline: identify master data sources → define matching keys/rules (deterministic
> first, fuzzy/probabilistic for the long tail) → define survivorship rules for conflicts →
> establish an ongoing stewardship process so the golden record stays current, not just a one-time
> cleanup.

**Q: "How do you measure data quality, and what would you do about a low score?"**
> A: Name the dimensions above, pick 2-3 relevant to the scenario given, and describe concrete
> remediation (source-system validation rules, automated quality checks with alerting, stewardship
> escalation) rather than just "clean the data."

**Q: "Where have you seen NLP help solve a 'single source of truth' type problem?"**
> Have one real or plausible example ready — e.g., using text similarity to deduplicate vendor
> names in free-text invoice data, or classifying inconsistent free-text category fields into a
> standardized taxonomy.
