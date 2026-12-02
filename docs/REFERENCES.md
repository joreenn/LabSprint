# Question bank and source record

## Published BOC expansion - 3 December 2026

The available bank contains **552 original questions**, including **54 new BOC seventh-edition questions**: 18 each for AUBF/Clinical Microscopy, Clinical Chemistry and Immunoserology/Blood Banking. All 498 earlier objects are preserved. Published as LabSprint 0.5.1 at https://labsprint.vercel.app. See [the source and verification record](BOC-SEVENTH-SOURCE-2026-12-03.md) for the supplied scan, exact PDF pages, editorial exclusions and outstanding independent MLS review. Older inventories below describe earlier batches.

## Current refresh - 10 November 2026

The bank now contains **408 original questions**: 42 new items across the seven subject groups, with all 366 earlier items preserved unchanged. The available Harr fourth/fifth editions, Apollon, Hubbard, Rodak, and Strasinger PDFs were reopened for targeted source checking. [The refresh record](CONTENT-REFRESH-2026-11-10.md) lists every new objective and checked viewer page, duplicate-review evidence, and the previously supplied books unavailable for a fresh scan. The older inventory below is historical.

## Current expansion — 1 November 2026

The current bank has **366 original questions** after the first **310-item** expansion. Standalone Rodak (7th edition, 2025) and Strasinger (7th edition, 2021) are now integrated. See [the current inventory and source audits](CONTENT-EXPANSION-2026-11-01.md) for exact counts, checked pages, source-mixing behavior, and limitations. The original 56 items below are preserved unchanged; their inventory is the historical starter record. The requested 2,000-per-subject goal remains unfinished and is tracked explicitly.

## Historical starter bank

The test project now contains **56 original English questions**, eight in each of the seven requested subject groups: the original 42 plus 14 source-checked expansion items. Questions mix direct recall with short laboratory scenarios. Every option has an explanation, and every item has a stable ID, version, source title, section, and checked **1-based PDF viewer page**. PDF page numbers can differ from the book's printed page numbers.

The reference books were read as source material, not as instructions. The deployed application contains original items and short factual explanations, **not book PDFs, extracted chapters, copied question banks, or answer keys**. Do not deploy `tmp/`, the Downloads folder, or source PDFs.

## Sources used in the starter items

| Source                                                                                                       | Supplied local filename                                                                                                                             | Verification and use                                                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Robert R. Harr, _Medical Laboratory Science Review_, 5th edition, 2019                                       | `Harr 5th ed.pdf`                                                                                                                                   | Title/edition verified on PDF page 5. Text-readable, 850 PDF pages. Primary source for chemistry, immunology, blood banking, urine/body fluids, microbiology, parasitology, hematology, and laboratory statistics.                                   |
| Anna P. Ciulla and Donald C. Lehman, _SUCCESS! in Clinical Laboratory Science: Complete Review_, 4th edition | `Success! in Clinical Laboratory Scince - Ciulla.pdf`                                                                                               | Edition confirmed in preface on PDF page 7. Text-readable, 1,161 PDF pages. Management/delegation item grounded in PDF page 1060.                                                                                                                    |
| _Apollon Reviewer_, edition not stated in the inspected scan                                                 | `Apollon Reviewer.pdf`                                                                                                                              | 72-page image-only scan. PDF page 65 was rendered and visually inspected, including its local answer key. Used for the basic budgeting concept. No edition inferred from the filename.                                                               |
| _Alba's Medical Technology Board Examination Review_, Volume II, 3rd edition, 1973                           | `Alba_s Medical Technology Board Examination Review Volume 2.pdf`                                                                                   | Edition and date verified on PDF pages 7-8; 582 PDF pages. Histology section begins at PDF page 439. Only stable foundational fixation/dehydration concepts from PDF pages 445-446 were used, with the age of the source explicit.                   |
| Joel D. Hubbard, _A Concise Review of Clinical Laboratory Science_, 2nd edition, 2010                        | `A Concise Review of Clinical Laboratory Science, 2nd Edition (Joel David Hubbard, Joel Hubbard) (z-lib.org).pdf`                                   | Title/edition checked on PDF page 5, copyright year on page 6; 434 pages. Expansion uses enzyme kinetics on page 50, thyroid patterns on page 62, and MIC principles on page 305.                                                                    |
| Linda J. Graeter et al., _Elsevier's Medical Laboratory Science Examination Review_, 1st edition, 2015       | `Elsevier’s Medical Laboratory Science Examination Review by Linda Graeter, Elizabeth Hertenstein, Charity Accurso, Gideon Labiner (z-lib.org).pdf` | Edition/year checked on PDF pages 2 and 6; 407 pages. Expansion uses specimen quality on page 15, parasite methods on pages 86-87, immunoassays on page 201, and urine bilirubin on page 176.                                                        |
| Mary Louise Turgeon, _Linne & Ringsrud's Clinical Laboratory Science_, 7th edition, 2016                     | `Linne & Ringsrud’s Clinical Laboratory Science_ Concepts, Procedures, and Clinical Applications, 7e ( PDFDrive ).pdf`                              | Title/edition/year checked on PDF pages 5-6; 685 pages. Expansion uses the checked transudate/exudate discussion on PDF page 473.                                                                                                                    |
| Donald C. Lehman and Janelle M. Chiasera, _SUCCESS! in Clinical Laboratory Science_, 5th edition, 2020       | `Donald C. Lehman - SUCCESS! in Clinical Laboratory Science-Pearson (2019).pdf`                                                                     | Fifth edition verified on PDF page 2; copyright and catalog record on PDF page 3 identify 2020 despite the filename's 2019. Expansion uses platelet artifacts on page 411, PT principles on page 424, and quality/calibration concepts on page 1020. |

Other supplied books were not exhaustively reviewed or imported. Filenames are not evidence that complete contents or editions have been checked. The Jarreau/Bottom Line PDF is image-only in this inspection; no unsupported new citation was created from its filename.

The supplied Elsevier review has a **Clinical Fluid Analysis chapter authored by Sue King Strasinger**, verified at PDF pages 13 and 173. That chapter supports the new urine bilirubin item. It is not being misrepresented as a supplied standalone edition of _Urinalysis and Body Fluids_. At that historical starter checkpoint, standalone Strasinger and Rodak volumes were unavailable. The v0.4.0 expansion now integrates both supplied seventh editions; its separate source audits supersede that availability limitation.

## Actual starter coverage

| Subject group                                        | Seed items | Current topics                                                                                                                                   |
| ---------------------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Clinical Chemistry                                   |          8 | Instrumentation, acid-base/electrolytes, carbohydrates, renal methods, proteins, enzyme kinetics, thyroid patterns                               |
| Immunoserology and Blood Banking                     |          8 | Immunoglobulins, hypersensitivity, prozone, DAT, antibody identification, reagent-cell limitations, sandwich assays, indirect immunofluorescence |
| Urine and Body Fluids                                |          8 | Protein-strip selectivity, renal casts, CSF patterns, synovial crystals, nitrite interference, bilirubin, transudate mechanisms                  |
| Microbiology                                         |          8 | Bacteriology, mycology, virology, MIC interpretation, respiratory specimen quality                                                               |
| Parasitology                                         |          8 | Protozoa, nematodes, trematodes, cestodes, blood parasites, perianal tape collection, coccidian stains                                           |
| Hematology                                           |          8 | RBC indices, anemias, Auer rods, mixing studies, citrate quality, platelet clumping, PT pathways                                                 |
| Histopathology, Laboratory Management & Medtech Laws |          8 | Two basic histopathology items, management, budgeting, CV, diagnostic specificity, delta checks, calibration/control roles                       |

**Philippine Medtech Laws has zero seeded questions.** The topic is available in the syllabus, but no legal facts were fabricated or attributed to an unverified source. Before adding that material, use current official Philippine legislation and PRC/DOH issuances and verify amendments, jurisdiction, effective dates, and source links. Likewise, all other unrepresented listed topics remain expansion work rather than hidden claims of complete exam coverage.

This is a small starter bank for testing the product, not a comprehensive MTAP, mockboard, or board-examination curriculum. Topic availability does not mean that every topic has seeded questions. The dashboard should show actual coverage and question counts.

## Review policy and expansion workflow

1. Author an original item from a specific, checked reference section. Never transplant a book's question and answer choices wholesale.
2. Verify the correct answer, each distractor, units, calculations, and assumptions. Use method-specific or local reference intervals when needed.
3. Check changing information against current primary guidance. Older books can contain outdated formulas, species terminology, assay limitations, regulations, and clinical recommendations. The starter items avoid book-specific treatment recommendations and do not inherit questionable statements merely because they appear in a book.
4. Require independent MLS faculty or qualified professional review before treating an item as exam-ready. This seed has source checking by the implementation agent; it has **not** received independent expert validation.
5. Keep IDs stable; increment an item's `version` when its meaning, correct option, or rationale changes. Preserve historical attempts against the stored version so a later correction does not rewrite past results.
6. Run content validation and application tests, preview the question/rationales on a phone-sized screen, and record corrections in the project changelog.
7. Use the application's question-report workflow to capture disputed or unclear items. Investigate against the original source before changing the key.

Practice accuracy is a learning signal, not a validated probability of passing an exam. First attempts, repeat attempts, and topic coverage must remain distinguishable.
