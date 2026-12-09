# Style Guide — accenture/data_strategist

Conventions for every file in this workspace.

## Who this is for

A candidate with 3+ years of experience touching **NLP / text analytics**, interviewing for an
Accenture **Data Strategist** project role. This person likely comes from an ML/data-science or
data-engineering background and is being evaluated on whether they can also speak the language of
data governance, data architecture, and data security — the "strategist" half of the title, not
just the NLP half. Write at that level: practical, interview-focused, assumes real hands-on
experience with text data, not a graduate-course introduction to NLP from zero.

## Two kinds of file

1. **Study notes** — concept explanations, interview Q&A, worked examples. Header reads
   `> **Type:** Study notes`.
2. **Templates / trackers** — meant to be copied or filled in (STAR tables, checklists,
   dashboards). Header reads `> **Type:** Template — copy or fill in directly`.

## Hard rules

1. **No generic filler.** Every bullet should be something you could actually say in an interview
   or actually check off a list — not a restatement of the heading.
2. **Every JD line has a home.** This workspace exists to prep for one specific JD. If content
   doesn't trace back to something in [`00_role_overview/jd_breakdown_and_prep_map.md`](00_role_overview/jd_breakdown_and_prep_map.md),
   it doesn't belong here.
3. **NLP content is interview-depth, not tutorial-depth.** Assume the reader has already trained a
   text classifier or built a search feature; focus on the *why* behind choices (why TF-IDF here
   vs. embeddings there, why this architecture scales and that one doesn't) because that's what
   gets probed in an SME-level interview.
4. **Data-strategy content stays concrete.** Don't describe governance or architecture in the
   abstract ("data governance ensures data quality") — name the actual mechanism (stewardship
   roles, a data catalog, lineage tracking, a specific framework) and connect it to a scenario an
   interviewer would actually raise.
5. **Honest caveats on anything company-specific.** Accenture's actual interview process varies by
   account, client, level, and hiring cycle. State this plainly wherever the process is discussed
   instead of presenting one version as universal. Likewise, don't fabricate a specific leaked
   question or a specific interviewer detail — general, well-known patterns about Accenture/IT-services
   hiring are fine; invented specifics presented as fact are not.
6. **Tables for anything tracked over time.** STAR story banks, trackers, checklists — plain
   Markdown tables, hand-editable.
7. **Code examples are Python**, runnable-looking (not pseudocode in a fence), since that's the
   working language for NLP tasks.
8. **Cross-link** related files with relative Markdown links instead of repeating content.

## Filenames

Fixed by [`MANIFEST.md`](MANIFEST.md) — don't rename, skip, or add files outside that list
without updating it first.
