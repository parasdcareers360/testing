# JD Breakdown & Prep Map

> **Type:** Study notes

## The JD, decoded

This JD is written in Accenture's standard **staffing/role-card format** — the same template
("Project Role", "Project Role Description", "Must have skills", "Good to have skills", "Minimum
X years", "15 years full time education") appears across many Accenture roles and clients on job
portals. Two things fall out of that:

- **The education line ("15 years full time education") is a formal HR/visa-sponsorship
  qualifier**, not a signal about the interview. It usually means "graduate degree" (10+2+3 or
  equivalent). Nothing to prep here.
- **"Project Role"** means you're being hired into a role pool that gets staffed onto a specific
  client engagement, not a fixed product team. That's why cross-functional collaboration and
  "becoming an SME" show up explicitly — delivery roles like this are judged partly on how fast
  you can operate independently on a client account.

## Line-by-line: what's actually being tested, and where to prep it

| JD line | What it's really asking | Where to prep |
|---|---|---|
| "Develop and implement a data strategy and architecture" | Can you reason about data strategy at a program level, not just build one pipeline? | [`01_data_strategy_and_governance/data_strategy_fundamentals.md`](../01_data_strategy_and_governance/data_strategy_fundamentals.md), [`data_architecture_patterns.md`](../01_data_strategy_and_governance/data_architecture_patterns.md) |
| "single source of truth... translate information into action" | MDM, data quality, and the gap between "we have data" and "we have a decision" | [`mdm_single_source_of_truth_and_data_quality.md`](../01_data_strategy_and_governance/mdm_single_source_of_truth_and_data_quality.md) |
| "Must To Have Skills: Proficiency in NLP" | **This is the bar.** Expect the deepest technical questions here. | [`03_nlp_and_text_analytics/`](../03_nlp_and_text_analytics/) (all 4 files) |
| "text analytics and semantic understanding techniques" | Specifically: classification/NER/topic modeling + embeddings/semantic search, not just "I used ChatGPT once" | [`embeddings_transformers_and_semantic_search.md`](../03_nlp_and_text_analytics/embeddings_transformers_and_semantic_search.md), [`text_classification_ner_topic_modeling.md`](../03_nlp_and_text_analytics/text_classification_ner_topic_modeling.md) |
| "data integration and data pipeline development" | ETL/ELT, orchestration, can you move data reliably at scale | [`04_data_integration_and_pipelines/etl_pipelines_and_scalable_data_workflows.md`](../04_data_integration_and_pipelines/etl_pipelines_and_scalable_data_workflows.md) |
| "data security principles and data governance frameworks" | Named frameworks (DAMA-DMBOK, DCAM), classification, PII handling | [`02_data_security_and_compliance/data_security_governance_and_compliance.md`](../02_data_security_and_compliance/data_security_governance_and_compliance.md), [`data_governance_frameworks.md`](../01_data_strategy_and_governance/data_governance_frameworks.md) |
| "large datasets and optimize data workflows for performance and scalability" | Distributed processing concepts, pipeline optimization, not just "it worked on my laptop" | [`etl_pipelines_and_scalable_data_workflows.md`](../04_data_integration_and_pipelines/etl_pipelines_and_scalable_data_workflows.md) |
| "Expected to perform independently and become an SME" | Seniority signal — behavioral questions will probe for ownership, not just task completion | [`05_behavioral_and_sme_readiness/sme_mentorship_and_collaboration_questions.md`](../05_behavioral_and_sme_readiness/sme_mentorship_and_collaboration_questions.md) |
| "Collaborate with cross-functional teams to align data strategy with organizational goals" | Can you translate technical work into business language for non-technical stakeholders | [`05_behavioral_and_sme_readiness/star_stories_for_this_role.md`](../05_behavioral_and_sme_readiness/star_stories_for_this_role.md) |
| "Monitor and assess data governance policies... compliance and security standards" | Ongoing governance operations, not just one-time design | [`data_governance_frameworks.md`](../01_data_strategy_and_governance/data_governance_frameworks.md) |
| "Support junior team members by sharing knowledge" | Mentorship story, required at this level | [`sme_mentorship_and_collaboration_questions.md`](../05_behavioral_and_sme_readiness/sme_mentorship_and_collaboration_questions.md) |
| "Continuously evaluate emerging data technologies" | Expect "what's new in NLP/data tooling that excites you" style question | [`llms_and_modern_nlp_for_data_strategy.md`](../03_nlp_and_text_analytics/llms_and_modern_nlp_for_data_strategy.md) |

## Priority order if time is short

1. **NLP depth** (explicit must-have, highest-scrutiny area) — `03_nlp_and_text_analytics/`
2. **Data governance + security vocabulary** (the "strategist" differentiator most candidates
   skip) — `01_data_strategy_and_governance/` + `02_data_security_and_compliance/`
3. **Pipelines/scale** — `04_data_integration_and_pipelines/`
4. **Behavioral/SME stories** — `05_behavioral_and_sme_readiness/` (don't skip this — at 3+ YOE
   for an SME-track role, a weak behavioral round can sink an otherwise strong technical round)
5. **Mock Q&A pass + scenario questions** — `06_mock_interview_qna/` the day before

## What this role is *not*

Despite the title, the JD's actual technical ask is closer to **"NLP engineer who understands
data governance"** than "enterprise data architect." Don't over-invest in deep data-warehouse
internals or cloud-platform certifications unless your real background is there — the one named
must-have skill is NLP, and that's where interview time will concentrate.
