# Accenture — Data Strategist Interview Prep

A focused, self-contained prep workspace built directly from the job description you were given
(Project Role: **Data Strategist**, must-have skill: **Natural Language Processing**, 3+ years
experience, Bengaluru). This is **not** a generic "data strategy" course — every folder maps back
to a specific line in the JD. See [`00_role_overview/jd_breakdown_and_prep_map.md`](00_role_overview/jd_breakdown_and_prep_map.md)
for the line-by-line mapping.

See [`STYLE_GUIDE.md`](STYLE_GUIDE.md) for how content here is written and
[`MANIFEST.md`](MANIFEST.md) for the full file inventory.

## Start here

1. Read [`00_role_overview/jd_breakdown_and_prep_map.md`](00_role_overview/jd_breakdown_and_prep_map.md) —
   what the JD actually requires vs. filler language, and where to go for each.
2. Read [`00_role_overview/accenture_interview_process.md`](00_role_overview/accenture_interview_process.md)
   so you know the shape of what's coming.
3. Since NLP is the one explicit *must-have*, start technical prep in
   [`03_nlp_and_text_analytics/`](03_nlp_and_text_analytics/) — this is where the bar is highest.
4. Layer in [`01_data_strategy_and_governance/`](01_data_strategy_and_governance/),
   [`02_data_security_and_compliance/`](02_data_security_and_compliance/), and
   [`04_data_integration_and_pipelines/`](04_data_integration_and_pipelines/) — this is the
   "strategist" half of the title, and it's where candidates with a pure-ML background usually
   under-prepare.
5. Don't skip [`05_behavioral_and_sme_readiness/`](05_behavioral_and_sme_readiness/) — the JD
   explicitly says "expected to perform independently and become an SME" and "support junior team
   members," which means the behavioral round is testing for seniority signals, not just a resume
   recap.
6. Drill [`06_mock_interview_qna/`](06_mock_interview_qna/) out loud in the last 1-2 days before
   the interview.

## Folder map

| Folder | What's in it |
|---|---|
| [`00_role_overview/`](00_role_overview/) | JD breakdown + prep map, Accenture interview process (with honest "varies" caveats), how to position your real background against this title |
| [`01_data_strategy_and_governance/`](01_data_strategy_and_governance/) | Data strategy fundamentals, governance frameworks (DAMA-DMBOK, DCAM), data architecture patterns (warehouse/lake/lakehouse/mesh), MDM + single source of truth + data quality |
| [`02_data_security_and_compliance/`](02_data_security_and_compliance/) | Data security principles, GDPR/DPDP-style compliance, classification, PII handling — with specific attention to PII in **unstructured text**, since that's where NLP and governance intersect |
| [`03_nlp_and_text_analytics/`](03_nlp_and_text_analytics/) | The must-have skill: NLP pipeline fundamentals, embeddings/transformers/semantic search, classification/NER/topic modeling, where LLMs fit into a data strategist's toolkit |
| [`04_data_integration_and_pipelines/`](04_data_integration_and_pipelines/) | ETL/ELT, pipeline design and orchestration, scaling for large datasets |
| [`05_behavioral_and_sme_readiness/`](05_behavioral_and_sme_readiness/) | STAR stories mapped to the JD's actual bullet points, SME/mentorship/cross-functional-collaboration questions |
| [`06_mock_interview_qna/`](06_mock_interview_qna/) | Realistic technical Q&A (NLP + data strategy combined) and scenario/case-style questions you can expect for this kind of client-delivery role |
| [`07_hands_on_projects/`](07_hands_on_projects/) | Project briefs you can actually build (or narrate from past work) that directly demonstrate "NLP + data governance" overlap |
| [`08_progress_tracking/`](08_progress_tracking/) | Progress dashboard + daily checklist |

## Conventions

- Files marked `> **Type:** Study notes` are dense reference material to read and absorb.
- Files marked `> **Type:** Template` are meant to be filled in by hand — trackers, STAR story
  tables, checklists.
- Code examples are Python, since that's the default language for NLP work.
- Where this workspace describes Accenture's actual interview process, it says explicitly that the
  process varies by client account, level, and hiring manager — treat it as calibration, not a
  script.
