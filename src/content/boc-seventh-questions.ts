import type { Question } from './types';
type Choice = readonly [text: string, rationale: string];
function item(
  id: string,
  subjectId: string,
  topic: string,
  kind: Question['kind'],
  pdfPage: number,
  section: string,
  stem: string,
  choices: readonly [Choice, Choice, Choice, Choice],
  correctIndex: number,
  takeaway: string,
): Question {
  return {
    id,
    subjectId,
    topic,
    kind,
    difficulty: kind === 'case' ? 'Application' : 'Foundation',
    stem,
    options: choices.map(([text, rationale], index) => ({
      id: String.fromCharCode(65 + index),
      text,
      rationale,
    })),
    correctOptionId: String.fromCharCode(65 + correctIndex),
    takeaway,
    version: 1,
    source: {
      title: 'BOC Study Guide: Clinical Laboratory Certification Examinations',
      edition: '7th edition (ASCP, 2022)',
      pdfPage,
      chapter: `${section}; printed page ${pdfPage - 20}`,
    },
  };
}
// Original teaching items based on visually checked explanation pages in the
// supplied scan. Publisher items/images are not imported. Independent MLS review is pending.
export const bocSeventhQuestions: Question[] = [
  item(
    'ubf-b7-001',
    'urine-body-fluids',
    'Renal physiology',
    'case',
    283,
    'Chapter 3 - nephron organization, explanation 150',
    'Two nephron diagrams are compared. One has a renal corpuscle near the corticomedullary border and a long loop reaching deep into the medulla. Which nephron type is represented?',
    [
      [
        'A juxtamedullary nephron',
        'Juxtamedullary nephrons have long loops that extend into the medulla and support the renal concentrating mechanism.',
      ],
      [
        'A superficial cortical nephron with a short loop',
        'Superficial cortical nephrons have shorter loops and do not match the deeply extending loop specified here.',
      ],
      [
        'A collecting duct identified as a separate nephron class',
        'A collecting duct receives fluid from nephrons; it is not the nephron class defined by this corpuscle and long loop.',
      ],
      [
        'A glomerular capillary tuft without a tubule',
        'A capillary tuft alone does not include the long tubular loop shown in the diagram.',
      ],
    ],
    0,
    'Long medullary loops distinguish juxtamedullary nephrons from superficial short-loop cortical nephrons.',
  ),
  item(
    'ubf-b7-002',
    'urine-body-fluids',
    'Urine chemistry',
    'recall',
    263,
    'Chapter 3 - physical characteristics, explanation 2',
    'An inherited-metabolism lesson connects excess urinary phenylketones with a musty odor. Which impaired conversion belongs to the classic phenylketonuria pathway?',
    [
      [
        'Tyrosine to homogentisate',
        'This is a later part of aromatic amino-acid degradation, not the initial conversion impaired in classic phenylketonuria.',
      ],
      [
        'Phenylalanine to tyrosine',
        'Classic phenylketonuria impairs hydroxylation of phenylalanine to tyrosine, promoting accumulation of phenylalanine metabolites.',
      ],
      [
        'Urea to ammonia',
        'Urease can produce ammonia from urea in a urine specimen; this is not the phenylketonuria pathway.',
      ],
      [
        'Heme to biliverdin',
        'Heme breakdown belongs to pigment metabolism rather than phenylalanine hydroxylation.',
      ],
    ],
    1,
    'Phenylketonuria concerns phenylalanine-to-tyrosine metabolism; urine odor by itself is not diagnostic.',
  ),
  item(
    'ubf-b7-003',
    'urine-body-fluids',
    'Urine chemistry',
    'case',
    265,
    'Chapter 3 - specific gravity, explanation 20',
    'Repeated urine specimens remain near a specific gravity of 1.010 despite changing fluid intake. Which term describes this persistently fixed concentration pattern?',
    [
      [
        'Hyposthenuria',
        'This describes dilute urine with specific gravity below that of glomerular filtrate, rather than a fixed value near 1.010.',
      ],
      [
        'Hypersthenuria',
        'This describes relatively concentrated urine, not an inability to move away from the filtrate-like concentration.',
      ],
      [
        'Isosthenuria',
        'A persistently fixed specific gravity near 1.010 is termed isosthenuria and can reflect impaired concentrating and diluting ability.',
      ],
      [
        'Glucosuria',
        'Glucosuria describes glucose in urine; it does not name a fixed specific-gravity pattern.',
      ],
    ],
    2,
    'Isosthenuria is a persistent filtrate-like specific gravity; one isolated reading of 1.010 does not establish it.',
  ),
  item(
    'ubf-b7-004',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    272,
    'Chapter 3 - microscopic examination, explanation 88',
    'A sediment contains a large flat epithelial cell whose margins are obscured by densely adherent coccobacilli. Which description best identifies this finding without overinterpreting a urine specimen?',
    [
      [
        'An oval fat body',
        'An oval fat body contains lipid droplets rather than a surface coating of coccobacilli.',
      ],
      [
        'A red-cell cast',
        'A red-cell cast requires erythrocytes within a cylindrical cast matrix, not a single coated squamous cell.',
      ],
      [
        'A renal tubular cell',
        'Renal tubular cells are not defined by a coccobacillary covering of a large flat squamous surface.',
      ],
      [
        'A clue cell',
        'A clue cell is a squamous epithelial cell coated with bacteria. In urine it may reflect genital material and does not alone diagnose a urinary infection.',
      ],
    ],
    3,
    'Clue cells are bacterially coated squamous cells; consider the specimen source when interpreting them.',
  ),
  item(
    'ubf-b7-005',
    'urine-body-fluids',
    'Urine microscopy',
    'recall',
    272,
    'Chapter 3 - microscopic examination, explanation 89',
    'A worksheet asks where transitional epithelial cells in urine originate. Which site belongs to the urothelial lining?',
    [
      [
        'Renal pelvis and bladder',
        'Urothelium lines the renal pelvis, ureters and bladder; shed transitional cells can enter urine from this lining.',
      ],
      [
        'Glomerular capillary lumen',
        'The capillary lumen is lined by endothelium, not transitional epithelium.',
      ],
      [
        'Proximal tubular epithelium',
        'The proximal tubule sheds renal tubular epithelial cells rather than urothelial cells.',
      ],
      [
        'External skin surface only',
        'External skin contamination commonly contributes squamous cells, not the urothelial population specified here.',
      ],
    ],
    0,
    'Transitional cells are urothelial cells; they have a different origin from renal tubular and squamous cells.',
  ),
  item(
    'ubf-b7-006',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    280,
    'Chapter 3 - urine crystals, explanation 133',
    'In an acidic urine, unusual yellow-brown spherical crystals show both radial lines and concentric rings. Which crystal should lead the morphology comparison?',
    [
      [
        'Tyrosine',
        'Tyrosine typically forms fine needles in clusters or sheaves rather than concentrically ringed spheres.',
      ],
      [
        'Leucine',
        'Leucine crystals are described as yellow-brown spheres with concentric rings and radial striations. Confirm unusual crystals rather than assigning a disease from shape alone.',
      ],
      [
        'Cystine',
        'Cystine typically forms colorless hexagonal plates rather than striated spheres.',
      ],
      [
        'Triple phosphate',
        'Triple phosphate commonly forms coffin-lid prisms in alkaline urine, unlike these acidic-urine spheres.',
      ],
    ],
    1,
    'Concentric rings with radial striations favor leucine when assessing an unusual spherical urine crystal.',
  ),
  item(
    'ubf-b7-007',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    285,
    'Chapter 3 - urine crystals, explanation 163',
    'A laboratory teaching slide from acidic urine shows very fine pale-yellow needles gathered into sheaves. Which amino-acid crystal is most consistent with that arrangement?',
    [
      ['Leucine', 'Leucine produces ringed spheres rather than bundles of fine needles.'],
      [
        'Cholesterol',
        'Cholesterol classically forms flat plates with notched corners, not needle sheaves.',
      ],
      [
        'Tyrosine',
        'Tyrosine crystals can form colorless or yellow fine needles arranged in bundles or sheaves.',
      ],
      ['Cystine', 'Cystine typically appears as flat hexagonal plates rather than fine needles.'],
    ],
    2,
    'Fine needle sheaves suggest tyrosine; do not confuse them with the ringed spheres of leucine.',
  ),
  item(
    'ubf-b7-008',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    278,
    'Chapter 3 - sediment artifacts, explanation 123',
    'A trainee calls every Maltese-cross pattern an oval fat body. One free round particle has a prominent central dimple and no enclosing cell. Which contaminant is an important alternative?',
    [
      [
        'A squamous epithelial nucleus',
        'A nucleus is not characterized by the combination of a central dimple and a starch-like Maltese-cross pattern.',
      ],
      [
        'A clump of bacteria',
        'Bacterial clumps do not characteristically produce a single round, centrally dimpled birefringent granule.',
      ],
      [
        'An erythrocyte ghost',
        'An erythrocyte ghost is a faint membrane outline; the described dimpled birefringent particle points elsewhere.',
      ],
      [
        'A starch granule',
        'Starch contamination can show a central indentation and Maltese-cross birefringence, so polarized light alone does not prove lipid within a cell.',
      ],
    ],
    3,
    'A Maltese cross is not exclusive to urinary lipid: starch granules are an important artifact.',
  ),
  item(
    'ubf-b7-009',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    278,
    'Chapter 3 - amorphous crystals, explanation 121',
    'Dense white amorphous material in alkaline urine obscures sediment structures. A separate aliquot clears with dilute acetic acid. Why must the original untreated sediment also be examined?',
    [
      [
        'Acid may remove crystals but also destroy erythrocytes and other elements',
        'Amorphous phosphates can dissolve in dilute acid, while fragile formed elements may be lost. Review the untreated preparation before interpreting the treated aliquot.',
      ],
      [
        'Acid converts every crystal into a cast',
        'Casts form in renal tubules; adding acid to a sediment aliquot does not convert crystals into casts.',
      ],
      [
        'Clearing proves the patient has no urinary cells',
        'Disappearance after chemical treatment cannot establish that cells were absent before treatment.',
      ],
      [
        'Clearing identifies all crystals as calcium oxalate',
        'Acid clearing in alkaline amorphous sediment supports phosphate assessment, not a universal identification as calcium oxalate.',
      ],
    ],
    0,
    'A clearing reagent can alter more than its intended target; keep the untreated sediment findings.',
  ),
  item(
    'ubf-b7-010',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    278,
    'Chapter 3 - sediment artifacts, explanation 125',
    'A suspected urinary cast is extremely long, twists like a thread, and is brightly birefringent under polarized light. Which interpretation best fits these features?',
    [
      [
        'A hyaline cast confirmed by length alone',
        'Length alone cannot confirm a cast, and a twisted strongly refractile thread is atypical for a smooth low-contrast hyaline cast.',
      ],
      [
        'A contaminating textile fiber',
        'Textile fibers may be long, twisted, refractile and birefringent, creating a cast-like artifact. Check morphology before reporting a cast.',
      ],
      [
        'A white-cell cast confirmed by birefringence',
        'White-cell casts require leukocytes in a cast matrix; birefringence alone does not establish them.',
      ],
      [
        'A waxy cast because all bright structures are waxy',
        'Waxy casts have their own rigid cast morphology; brightness does not make a twisted thread a waxy cast.',
      ],
    ],
    1,
    'Long twisted fibers can mimic casts; the cast matrix and overall morphology matter.',
  ),
  item(
    'ubf-b7-011',
    'urine-body-fluids',
    'Serous fluids',
    'recall',
    287,
    'Chapter 3 - body-fluid collection terminology, explanation 168',
    'Three fluid containers are labelled pleural, pericardial and peritoneal. Which collection-name pairing is correct for the pleural container?',
    [
      [
        'Pericardiocentesis - pleural fluid',
        'Pericardiocentesis refers to the pericardial space around the heart.',
      ],
      [
        'Paracentesis - cerebrospinal fluid',
        'Paracentesis in this context refers to peritoneal fluid, not cerebrospinal fluid.',
      ],
      [
        'Thoracentesis - pleural fluid',
        'Thoracentesis is the collection term for fluid from the pleural cavity.',
      ],
      [
        'Lumbar puncture - peritoneal fluid',
        'Lumbar puncture obtains cerebrospinal fluid rather than a peritoneal effusion.',
      ],
    ],
    2,
    'Match thoracentesis with pleural fluid, pericardiocentesis with pericardial fluid, and paracentesis with peritoneal fluid.',
  ),
  item(
    'ubf-b7-012',
    'urine-body-fluids',
    'Other body fluids',
    'case',
    292,
    'Chapter 3 - manual counting geometry, explanations 205 and 209',
    'For a semen-count calculation, four large squares each have area 1 mm² and chamber depth 0.1 mm. A total of 80 sperm is counted in that combined area after a 1:20 dilution. What concentration in the original sample follows?',
    [
      [
        '4 million/mL',
        'This follows from 80 × 20 / 0.4 = 4,000 per microliter, then multiplying by 1,000 to express 4 million per milliliter.',
      ],
      [
        '0.2 million/mL',
        'This omits the dilution factor of 20 and would describe the diluted specimen rather than the original sample.',
      ],
      [
        '40 million/mL',
        'This is ten times too high; the specified combined chamber volume is 0.4 microliter, not 0.04.',
      ],
      [
        '4,000 million/mL',
        'This applies an extra factor of 1,000 after the microliter-to-milliliter conversion has already been made.',
      ],
    ],
    0,
    'Use counted cells × dilution / counted volume, then convert per microliter to per milliliter.',
  ),

  item(
    'cc-b7-001',
    'chemistry',
    'Carbohydrates',
    'case',
    189,
    'Chapter 2 - glycated hemoglobin, explanation 19',
    'Mean glucose exposure is unchanged, but erythrocytes are being destroyed earlier than usual. In the absence of a separate analytical interference, how can this affect HbA1c interpretation?',
    [
      [
        'It must raise HbA1c because younger cells contain more glycated hemoglobin',
        'Younger cells have had less time for glycation; shortened survival does not require an increased HbA1c.',
      ],
      [
        'It can lower HbA1c relative to the glucose exposure',
        'Shortened erythrocyte survival reduces the time available for glycation and can lower HbA1c independently of the assay method.',
      ],
      [
        'It has no effect unless the person fasted',
        'Cell survival affects interpretation independently of fasting status.',
      ],
      [
        'It converts HbA1c into a measurement of serum albumin',
        'HbA1c remains a hemoglobin measurement; serum glycated proteins are different analytes.',
      ],
    ],
    1,
    'Interpret HbA1c with erythrocyte survival in mind; shortened survival can produce a low result for the mean glycemia.',
  ),
  item(
    'cc-b7-002',
    'chemistry',
    'Carbohydrates',
    'case',
    189,
    'Chapter 2 - glucose specimen integrity, explanations 25-27',
    'Two matched blood specimens are obtained from a patient with marked leukocytosis. Plasma is separated immediately in one, while the other stays in contact with cells at room temperature. Which difference is most plausible after a delay?',
    [
      [
        'The delayed tube must have higher glucose from leukocyte production',
        'Ongoing cellular glucose consumption, rather than obligatory glucose production, is the key preanalytical issue.',
      ],
      [
        'Both must remain identical because glucose cannot enter cells after collection',
        'Cells can continue metabolic activity after collection; specimen handling can change measured glucose.',
      ],
      [
        'The delayed tube can have lower glucose because cells continue glycolysis',
        'Cellular glycolysis consumes glucose; a high cell burden can make prompt separation especially important.',
      ],
      [
        'Only the sodium concentration can change',
        'Glucose is specifically susceptible to ongoing cellular metabolism in an unseparated specimen.',
      ],
    ],
    2,
    'Blood-cell contact can lower measured glucose after collection; do not confuse this handling effect with true hypoglycemia.',
  ),
  item(
    'cc-b7-003',
    'chemistry',
    'Enzymes',
    'case',
    189,
    'Chapter 2 - enzyme activity units, explanation 28',
    'Under a defined assay condition, an enzyme preparation converts 6 micromoles of substrate in 2 minutes at a constant rate. Using 1 U = 1 micromole/minute, what activity is present in that preparation?',
    [
      [
        '12 U',
        'Multiplying substrate amount by time gives the wrong operation; activity is a rate.',
      ],
      ['0.33 U', 'This reverses the amount-per-time relationship.'],
      ['6 U', 'This treats the two-minute total as though it were measured in one minute.'],
      [
        '3 U',
        'Six micromoles divided by two minutes is 3 micromoles per minute, or 3 U under the stated conditions.',
      ],
    ],
    3,
    'An enzyme unit is a reaction rate under defined conditions, not a mass of enzyme.',
  ),
  item(
    'cc-b7-004',
    'chemistry',
    'Lipids and lipoproteins',
    'recall',
    190,
    'Chapter 2 - lipoprotein composition, explanations 36 and 39',
    'A diagram arranges the major plasma lipoprotein classes by density. Which feature helps explain why HDL belongs at the high-density end?',
    [
      [
        'A relatively large protein proportion and small particle size',
        'Compared with triglyceride-rich particles, HDL has a high protein proportion and is small and dense.',
      ],
      [
        'The greatest triglyceride load and largest diameter',
        'Those features fit chylomicrons much better than HDL.',
      ],
      [
        'Complete absence of apolipoproteins',
        'HDL contains apolipoproteins; their absence cannot explain its density.',
      ],
      [
        'A structure made only of free fatty acids',
        'HDL is a lipoprotein particle with multiple lipid and protein constituents, not free fatty acids alone.',
      ],
    ],
    0,
    'Lipoprotein density reflects composition: protein-rich HDL is denser than triglyceride-rich chylomicrons.',
  ),
  item(
    'cc-b7-005',
    'chemistry',
    'Lipids and lipoproteins',
    'case',
    190,
    'Chapter 2 - LDL metabolism, explanation 40',
    'In a model of familial hypercholesterolemia, functional LDL receptors on hepatocytes are markedly reduced. Which direct consequence best explains an increased circulating LDL concentration?',
    [
      [
        'Faster receptor-mediated LDL removal',
        'Faster removal would tend to lower circulating LDL; receptor deficiency has the opposite effect.',
      ],
      [
        'Reduced receptor-mediated LDL uptake and clearance',
        'Loss of functional LDL receptors impairs LDL removal from plasma and can raise its concentration.',
      ],
      [
        'Immediate conversion of all LDL into chylomicrons',
        'LDL receptor loss does not turn LDL particles into intestinal chylomicrons.',
      ],
      [
        'Elimination of all cholesterol synthesis',
        'Receptor loss does not abolish cholesterol synthesis; impaired uptake is the mechanism asked here.',
      ],
    ],
    1,
    'An LDL receptor defect can increase plasma LDL by impairing its clearance.',
  ),
  item(
    'cc-b7-006',
    'chemistry',
    'Proteins',
    'recall',
    197,
    'Chapter 2 - protein electrophoresis, explanation 116',
    'A serum protein electrophoresis discussion focuses on a markedly reduced alpha-1 fraction. Which major protein in that region warrants particular consideration?',
    [
      [
        'Transferrin',
        'Transferrin contributes primarily to the beta region rather than being the major alpha-1 protein.',
      ],
      [
        'Albumin',
        'Albumin forms its own fast-migrating fraction rather than the alpha-1 fraction.',
      ],
      [
        'Alpha-1 antitrypsin',
        'Alpha-1 antitrypsin is a major contributor to the alpha-1 region; a low fraction warrants appropriate follow-up rather than a diagnosis from the tracing alone.',
      ],
      ['IgG', 'Most IgG contributes to the gamma region, not the major alpha-1 band.'],
    ],
    2,
    'Alpha-1 antitrypsin is a major alpha-1 electrophoretic protein.',
  ),
  item(
    'cc-b7-007',
    'chemistry',
    'Proteins',
    'case',
    197,
    'Chapter 2 - protein electrophoresis, explanation 120',
    'An electrophoretic tracing has low albumin and a broad increase that fills the usual separation between beta and gamma regions. Which pattern name best describes the tracing?',
    [
      [
        'An isolated albumin doublet',
        'An albumin doublet concerns two albumin bands, not a broad continuous beta-to-gamma region.',
      ],
      [
        'A sharply restricted gamma spike',
        'A narrow restricted spike differs from the broad bridging pattern described.',
      ],
      [
        'An isolated increase in the alpha-1 fraction',
        'The described change lies between beta and gamma, not solely in alpha-1.',
      ],
      [
        'Beta-gamma bridging',
        'Loss of the usual beta-gamma separation is called beta-gamma bridging and can be seen in cirrhosis; the tracing alone is not a complete diagnosis.',
      ],
    ],
    3,
    'Beta-gamma bridging is a broad electrophoretic pattern, distinct from a narrow monoclonal spike.',
  ),
  item(
    'cc-b7-008',
    'chemistry',
    'Enzymes',
    'case',
    197,
    'Chapter 2 - CK immunoinhibition, explanation 118',
    'A CK activity assay inhibits M subunits and attributes the remaining activity to the B component of CK-MB. Why could an unusually large amount of CK-BB cause an overestimate?',
    [
      [
        'CK-BB also contributes uninhibited B-subunit activity',
        'Residual activity can include CK-BB as well as the B subunit of CK-MB, undermining an assumption that all residual activity comes from CK-MB.',
      ],
      [
        'Anti-M converts CK-BB into CK-MM',
        'The inhibitor suppresses M activity; it does not convert one isoenzyme into another.',
      ],
      [
        'CK-BB contains only M subunits',
        'CK-BB contains B subunits, so an M-directed inhibitor does not remove its activity by that mechanism.',
      ],
      [
        'The method directly counts CK-MB molecules by mass',
        'This scenario measures activity after inhibition, not a CK-MB-specific mass signal.',
      ],
    ],
    0,
    'CK immunoinhibition depends on the source of residual B activity; CK-BB can violate the CK-MB assumption.',
  ),
  item(
    'cc-b7-009',
    'chemistry',
    'Acid-base and electrolytes',
    'case',
    205,
    'Chapter 2 - calculated osmolality, explanation 211',
    'Use this teaching formula: calculated osmolality = 2 × sodium + glucose/18 + BUN/2.8. Sodium is 138 mmol/L, glucose 180 mg/dL and BUN 28 mg/dL. What estimate follows?',
    [
      [
        '276 mOsm/kg',
        'This includes only 2 × sodium and omits the supplied glucose and BUN contributions.',
      ],
      [
        '296 mOsm/kg',
        'The estimate is 276 + 10 + 10 = 296 mOsm/kg using the specified units and formula.',
      ],
      [
        '346 mOsm/kg',
        'Adding unconverted mg/dL glucose and BUN to sodium does not follow the given formula.',
      ],
      ['148 mOsm/kg', 'This omits the sodium multiplier and one of the remaining contributions.'],
    ],
    1,
    'Calculated osmolality requires the formula-specific units; it is an estimate rather than a direct measurement.',
  ),
  item(
    'cc-b7-010',
    'chemistry',
    'Proteins',
    'case',
    205,
    'Chapter 2 - protein charge, explanation 217',
    'A purified protein is placed in a buffer below its isoelectric point. Ignoring electro-osmosis and other matrix effects, which net charge and migration direction are expected in an electric field?',
    [
      [
        'Net negative charge toward the cathode',
        'A negatively charged protein is attracted to the anode; below its isoelectric point the assumed charge is also incorrect.',
      ],
      [
        'No net charge at every pH',
        'Zero net charge occurs at the isoelectric point, not at every buffer pH.',
      ],
      [
        'Net positive charge toward the cathode',
        'Below its isoelectric point a protein carries a net positive charge and is attracted toward the negative electrode, the cathode.',
      ],
      [
        'Net positive charge toward the anode',
        'The anode is positive and does not attract the net-positive protein in the simplified model.',
      ],
    ],
    2,
    'Compare buffer pH with the protein isoelectric point before predicting electrophoretic direction.',
  ),
  item(
    'cc-b7-011',
    'chemistry',
    'Endocrinology',
    'case',
    215,
    'Chapter 2 - adrenal feedback, explanation 338',
    'A feedback exercise gives a low cortisol result with an elevated ACTH result. Which level of dysfunction best fits, assuming valid assays and no exogenous glucocorticoid effect?',
    [
      [
        'Pituitary ACTH deficiency',
        'Pituitary ACTH deficiency would tend to produce low or inappropriately normal ACTH, rather than the elevated value given.',
      ],
      [
        'Hypothalamic stimulation failure',
        'Reduced hypothalamic stimulation would not best explain an elevated ACTH response to low cortisol.',
      ],
      [
        'Autonomous excess cortisol production',
        'Autonomous cortisol excess is inconsistent with the low cortisol value in this exercise.',
      ],
      [
        'Primary adrenal cortisol-production failure',
        'Low cortisol removes negative feedback, allowing ACTH to rise when the pituitary responds to primary adrenal dysfunction. Clinical diagnosis requires further assessment.',
      ],
    ],
    3,
    'Low cortisol with elevated ACTH suggests a primary adrenal feedback pattern; distinguish the pattern from a complete diagnosis.',
  ),
  item(
    'cc-b7-012',
    'chemistry',
    'Endocrinology',
    'recall',
    215,
    'Chapter 2 - adrenal steroid synthesis, explanation 332',
    'A steroid-pathway exercise blocks 21-hydroxylase activity. Which upstream analyte is characteristically increased and is commonly measured when evaluating this enzyme defect?',
    [
      [
        '17-hydroxyprogesterone',
        'Impaired 21-hydroxylation can lead to accumulation of 17-hydroxyprogesterone, a key laboratory analyte in evaluating this defect.',
      ],
      [
        'Cortisol as an obligatory excess product',
        'The block impairs the pathway toward cortisol rather than requiring cortisol overproduction.',
      ],
      [
        'ACTH as the missing adrenal enzyme',
        'ACTH is a pituitary hormone, not the adrenal enzyme or the steroid precursor asked for.',
      ],
      [
        'Aldosterone as an obligatory excess product',
        'Aldosterone is not the characteristic accumulating precursor; its production can be reduced in salt-wasting forms.',
      ],
    ],
    0,
    'A 21-hydroxylase block is associated with increased 17-hydroxyprogesterone; interpret measurements in clinical and assay context.',
  ),

  item(
    'ibb-b7-001',
    'immunoserology-blood-banking',
    'Blood groups',
    'recall',
    95,
    'Chapter 1 - ABO carbohydrate determinants, explanation 85',
    'An ABO carbohydrate diagram already contains an H precursor. Which terminal sugar distinguishes the A determinant when added by A transferase?',
    [
      [
        'Fucose',
        'Fucose is associated with formation of H substance rather than the A-specific terminal addition.',
      ],
      [
        'N-acetylgalactosamine',
        'A transferase adds N-acetylgalactosamine to the H precursor to form the A determinant.',
      ],
      [
        'Galactose',
        'Galactose is the characteristic B-transferase addition rather than the A-specific sugar.',
      ],
      [
        'Sialic acid',
        'Sialic acid contributes to red-cell surface charge but is not the A-transferase sugar in this ABO pathway.',
      ],
    ],
    1,
    'Distinguish the A-specific N-acetylgalactosamine addition from the B-specific galactose addition and the H-associated fucose.',
  ),
  item(
    'ibb-b7-002',
    'immunoserology-blood-banking',
    'Blood groups',
    'case',
    95,
    'Chapter 1 - Rh compound antigens, explanations 79-80',
    'Two Rh arrangements both express c and e, but one carries them together on the same inherited Rh haplotype. Which antigen specificity helps distinguish this cis arrangement?',
    [
      [
        'Anti-D',
        'Anti-D assesses D antigen rather than whether c and e are inherited together in cis.',
      ],
      ['Anti-K', 'K belongs to the Kell system, not the Rh c/e compound determinant.'],
      [
        'Anti-f',
        'The f compound antigen is associated with c and e in cis. The presence of c and e somewhere in a phenotype alone is not sufficient to establish that arrangement.',
      ],
      [
        'Anti-Fya',
        'Fya belongs to the Duffy system and does not distinguish a cis c/e arrangement.',
      ],
    ],
    2,
    'Rh f reactivity concerns the cis c/e combination, not simply separate c-positive and e-positive results.',
  ),
  item(
    'ibb-b7-003',
    'immunoserology-blood-banking',
    'Blood groups',
    'case',
    109,
    'Chapter 1 - routine serology, explanation 236',
    'After a recent red-cell transfusion, an antigen-typing tube contains distinct clumps plus many separate unagglutinated cells. Which explanation best fits this mixed-field appearance?',
    [
      [
        'All cells necessarily carry identical antigen expression',
        'A mixed-field result can indicate antigen-positive and antigen-negative populations rather than a uniform population.',
      ],
      [
        'The tube proves a single antibody has two binding sites',
        'Antibody valency does not explain the coexistence of visibly reacting and nonreacting red-cell populations.',
      ],
      [
        'Every such result must be rouleaux',
        'Rouleaux is a different pattern and cannot be assigned solely from two apparent reacting populations.',
      ],
      [
        'Two red-cell populations may be present',
        'Donor and recipient red cells can differ in antigen expression, producing reacting and nonreacting populations. Confirm the history and investigate the finding.',
      ],
    ],
    3,
    'Mixed-field agglutination can reflect two red-cell populations, including after transfusion.',
  ),
  item(
    'ibb-b7-004',
    'immunoserology-blood-banking',
    'Blood groups',
    'case',
    109,
    'Chapter 1 - ABO antibody development, explanation 234',
    'A newborn has a clear forward ABO result but little expected anti-A or anti-B activity in reverse typing. Which explanation best accounts for the age-related limitation?',
    [
      [
        'The infant has not yet developed the usual ABO antibody pattern',
        'Expected ABO antibodies develop after birth, so a newborn reverse group does not provide the same check as an established adult antibody pattern.',
      ],
      [
        'ABO antigens never occur on neonatal red cells',
        'Neonatal red cells can express ABO antigens; absent adult-like plasma antibodies are a different issue.',
      ],
      [
        'Reverse typing measures only neonatal D antigen',
        'Reverse typing examines plasma reactions with reagent A and B cells, not D antigen.',
      ],
      [
        'Every newborn is genetically group AB',
        'Age does not determine ABO genotype or make all newborns group AB.',
      ],
    ],
    0,
    'Neonatal ABO interpretation must account for the undeveloped expected plasma antibody pattern.',
  ),
  item(
    'ibb-b7-005',
    'immunoserology-blood-banking',
    'Antibody identification',
    'case',
    100,
    'Chapter 1 - immunoglobulin characterization, explanation 143',
    'A reference investigation treats patient serum with DTT, rather than treating the reagent red cells. A reactive antibody component disappears. Which property of serum treatment explains loss of an IgM component?',
    [
      [
        'DTT adds complement to every serum antibody',
        'DTT does not explain the change by adding complement to antibodies.',
      ],
      [
        'Reduction of disulfide bonds disrupts the IgM multimer',
        'DTT can disrupt IgM structure and its reactivity. This serum application is distinct from DTT treatment of red-cell antigens.',
      ],
      [
        'DTT converts all IgG molecules into IgM',
        'A reducing agent does not change an antibody heavy-chain class from IgG to IgM.',
      ],
      [
        'DTT removes only the target antigen from untreated reagent cells',
        'In this scenario the serum was treated; the reagent red cells were not DTT-treated.',
      ],
    ],
    1,
    'Specify what DTT treated: serum IgM characterization and red-cell antigen destruction are different applications.',
  ),
  item(
    'ibb-b7-006',
    'immunoserology-blood-banking',
    'Immunoglobulins',
    'recall',
    100,
    'Chapter 1 - complement-binding subclasses, explanation 142',
    'Which pair of human IgG subclasses is especially effective at activating the classical complement pathway?',
    [
      [
        'IgG2 and IgG4',
        'These are not the pair with the strongest typical classical complement activation; IgG4 does not effectively activate that pathway.',
      ],
      [
        'IgA1 and IgA2',
        'These are IgA subclasses, not IgG subclasses, and are not the pair asked for.',
      ],
      [
        'IgG1 and IgG3',
        'IgG1 and IgG3 are the IgG subclasses most effective at classical complement activation.',
      ],
      ['IgM and IgD', 'These are separate immunoglobulin classes rather than subclasses of IgG.'],
    ],
    2,
    'Immunoglobulin subclass matters: IgG1 and IgG3 are efficient classical complement activators.',
  ),
  item(
    'ibb-b7-007',
    'immunoserology-blood-banking',
    'Immunoglobulins',
    'recall',
    662,
    'Chapter 8 - antibody fragments, explanation 43',
    'An antibody-structure exercise digests IgG with papain under conventional conditions. Which fragment set should be drawn?',
    [
      [
        'One intact IgM pentamer',
        'Proteolysis of IgG does not create an IgM pentamer or change the heavy-chain class.',
      ],
      [
        'Only two free light chains',
        'The conventional papain products retain heavy-light antigen-binding fragments as well as Fc.',
      ],
      [
        'One joined F(ab′)2 fragment without a separate intact Fc',
        'A joined F(ab′)2 fragment is associated with pepsin digestion rather than the standard papain fragment pattern.',
      ],
      [
        'Two separate Fab fragments and one Fc fragment',
        'Papain cleavage yields two monovalent Fab antigen-binding fragments and one Fc fragment.',
      ],
    ],
    3,
    'Papain produces separate Fab fragments; distinguish that pattern from pepsin-associated F(ab′)2.',
  ),
  item(
    'ibb-b7-008',
    'immunoserology-blood-banking',
    'Immune cells and complement',
    'case',
    660,
    'Chapter 8 - opsonization, explanations 13-14',
    'A particle becomes easier for a macrophage to ingest after its surface is coated with C3b. Which immune function is illustrated?',
    [
      [
        'Opsonization',
        'C3b can tag a target for recognition by phagocyte complement receptors, enhancing uptake.',
      ],
      [
        'Immunoglobulin class switching',
        'Class switching changes antibody heavy-chain expression in B cells, not complement coating of a particle.',
      ],
      [
        'V(D)J recombination',
        'This assembles antigen-receptor gene segments; it does not describe complement tagging for phagocytosis.',
      ],
      [
        'Clonal deletion',
        'Clonal deletion removes selected lymphocytes, not an opsonized particle by macrophage uptake.',
      ],
    ],
    0,
    'An opsonin such as C3b promotes phagocytic recognition; tagging and direct membrane lysis are different functions.',
  ),
  item(
    'ibb-b7-009',
    'immunoserology-blood-banking',
    'Immune cells and complement',
    'recall',
    661,
    'Chapter 8 - lymphocyte markers, explanation 29',
    'A flow-cytometry teaching panel needs a marker shared by conventional mature T lymphocytes across helper and cytotoxic subsets. Which marker best fits?',
    [
      [
        'CD19',
        'CD19 is primarily a B-lineage marker rather than the general mature T-cell marker sought here.',
      ],
      [
        'CD3',
        'CD3 is associated with the T-cell receptor complex and identifies conventional mature T cells across CD4 and CD8 subsets.',
      ],
      ['CD41', 'CD41 is a platelet/megakaryocytic marker, not a general T-cell marker.'],
      ['CD235a', 'CD235a is an erythroid marker rather than a conventional mature T-cell marker.'],
    ],
    1,
    'CD3 identifies conventional mature T lymphocytes; CD4 and CD8 separate major subsets.',
  ),
  item(
    'ibb-b7-010',
    'immunoserology-blood-banking',
    'Serologic methods',
    'case',
    677,
    'Chapter 8 - competitive immunoassays, explanation 215',
    'Patient antigen and labelled antigen compete for a fixed number of antibody-binding sites. The measured signal comes from labelled antigen retained after washing. Within the validated range, how should more patient antigen affect the retained label?',
    [
      [
        'It must increase label binding as in a sandwich assay',
        'This assay is competitive; it does not use the increasing capture-and-detection signal relationship of a sandwich format.',
      ],
      [
        'It must leave retained label unchanged',
        'Competition for finite binding sites changes how much labelled antigen remains bound.',
      ],
      [
        'It should reduce retained labelled antigen and its signal',
        'More unlabelled patient antigen competes for binding sites, leaving less labelled antigen bound in this specified competitive design.',
      ],
      [
        'It converts the label into the patient antibody',
        'Competition changes binding proportions, not the molecular identity of the label.',
      ],
    ],
    2,
    'Competitive assays can have an inverse signal-analyte relationship; identify which fraction supplies the signal.',
  ),
  item(
    'ibb-b7-011',
    'immunoserology-blood-banking',
    'Serologic methods',
    'recall',
    677,
    'Chapter 8 - nontreponemal methods, explanations 218-220',
    'In an RPR teaching diagram, small antigen-antibody clumps form around lipoidal antigen particles. Which pair correctly identifies the reaction and the antibody target?',
    [
      [
        'Complement fixation - intact red-cell D antigen',
        'RPR is not a complement-fixation assay directed at the D blood-group antigen.',
      ],
      [
        'Direct fluorescence - treponemal DNA',
        'RPR is not direct fluorescence and does not detect treponemal DNA.',
      ],
      [
        'Neutralization - purified viral capsid',
        'Viral neutralization is a different assay principle and target.',
      ],
      [
        'Flocculation - lipoidal antigens including cardiolipin',
        'RPR is a nontreponemal flocculation assay detecting antibodies reactive with lipoidal antigens. Reactivity alone does not prove syphilis.',
      ],
    ],
    3,
    'RPR measures nontreponemal lipoidal-antigen antibody reactivity, not direct detection of the organism.',
  ),
  item(
    'ibb-b7-012',
    'immunoserology-blood-banking',
    'Immune cells and complement',
    'case',
    670,
    'Chapter 8 - complement deficiencies, explanation 140',
    'An immunology case links repeated invasive Neisseria infections with an inherited inability to assemble an effective membrane attack complex. Which complement group is most directly involved?',
    [
      [
        'Terminal components C5 through C9',
        'These components assemble the terminal membrane attack complex; deficiency increases susceptibility to invasive Neisseria infection.',
      ],
      [
        'The alternative-pathway factor B alone as the terminal pore',
        'Factor B contributes to alternative-pathway activation but is not the group that forms the terminal pore.',
      ],
      [
        'C1q alone as the entire membrane attack complex',
        'C1q participates in classical-pathway initiation, not construction of the complete terminal complex.',
      ],
      [
        'Immunoglobulin light chains alone',
        'Light chains contribute to antibodies; they are not complement components forming the membrane attack complex.',
      ],
    ],
    0,
    'Terminal complement defects impair membrane attack complex formation and are associated with invasive Neisseria infections.',
  ),

  // Continuation: six more source-checked items per priority subject.
  item(
    'ubf-b7-013',
    'urine-body-fluids',
    'Urine microscopy',
    'case',
    276,
    'Chapter 3 - calcium oxalate morphology, explanation 116',
    'A sediment contains colorless oval and dumbbell-shaped calcium oxalate crystals rather than envelope forms. Which distinction best explains the two appearances?',
    [
      [
        'The oval and dumbbell forms are monohydrate; envelopes are usually dihydrate',
        'Calcium oxalate can occur in different hydration forms: monohydrate forms include ovals and dumbbells, while dihydrate crystals commonly resemble envelopes.',
      ],
      [
        'All calcium oxalate forms are hexagonal plates',
        'Hexagonal plates are characteristic of cystine, not the hydration-dependent forms of calcium oxalate.',
      ],
      [
        'The oval forms must be monosodium urate from joint fluid',
        'Monosodium urate classically forms needles in synovial fluid, not the calcium oxalate forms described in urine.',
      ],
      [
        'Envelope crystals are always cholesterol',
        'Cholesterol typically forms flat plates with notched corners rather than the classic calcium oxalate envelope.',
      ],
    ],
    0,
    'Calcium oxalate monohydrate and dihydrate can look different; crystal shape alone does not establish a toxic exposure.',
  ),
  item(
    'ubf-b7-014',
    'urine-body-fluids',
    'Other body fluids',
    'case',
    293,
    'Chapter 3 - semen examination, explanation 212',
    'A trainee prepares a fixed, stained semen smear and then tries to calculate the percentage of progressively moving sperm. Which preparation is needed to assess movement?',
    [
      [
        'A fresh, unfixed wet preparation under the validated motility protocol',
        'Movement must be observed in an unfixed preparation; fixation and staining prevent meaningful assessment of living sperm motility.',
      ],
      [
        'The same fixed smear examined with stronger illumination',
        'Brighter light cannot restore movement after cells have been fixed.',
      ],
      [
        'A dried smear examined only for head shape',
        'A morphology preparation evaluates structural features, not progressive movement in a living sample.',
      ],
      [
        'An eosin-nigrosin vitality result alone',
        'Vitality assesses membrane integrity; living sperm may be immotile, so vitality does not replace a motility assessment.',
      ],
    ],
    0,
    'Semen motility, morphology and vitality are different measurements and require appropriate preparations.',
  ),
  item(
    'ubf-b7-015',
    'urine-body-fluids',
    'Other body fluids',
    'case',
    293,
    'Chapter 3 - replicate chamber quality, explanation 215',
    "Two counts of a mixed semen specimen disagree beyond the laboratory's established acceptance limit. Which response best protects the reliability of the reported concentration?",
    [
      [
        'Average the discrepant counts without investigation',
        'An average can conceal a loading or mixing problem when replicate agreement has failed.',
      ],
      [
        'Report the higher count because it is more favorable',
        'Selecting a result for its favorability introduces bias and does not address failed replicate agreement.',
      ],
      [
        'Investigate mixing and loading, then repeat counting according to the validated procedure',
        'Replicates outside the established limit require investigation and repeat preparation/counting as appropriate before reporting a reliable result.',
      ],
      [
        'Replace the chamber count with a subjective motility estimate',
        'Motility and sperm concentration are separate measurements; one cannot replace the other.',
      ],
    ],
    2,
    "Use the laboratory's validated replicate-agreement rule; do not average away an unacceptable discrepancy.",
  ),
  item(
    'ubf-b7-016',
    'urine-body-fluids',
    'Cerebrospinal fluid',
    'case',
    293,
    'Chapter 3 - CSF-associated transferrin, explanation 219',
    'A laboratory is asked to assess whether clear nasal drainage contains CSF. Which specialized protein test is used to investigate a cranial CSF leak?',
    [
      [
        'Urine microalbumin alone',
        'Urine albumin testing assesses a different specimen and does not specifically identify CSF in nasal drainage.',
      ],
      [
        'Beta-2 transferrin in the drainage',
        'Beta-2 transferrin is a CSF-associated isoform used in testing nasal or ear fluid for a possible cranial CSF leak. Interpret it with the clinical context and method limitations.',
      ],
      [
        'Serum C-reactive protein alone',
        'CRP is an inflammatory marker and does not identify the source of clear nasal drainage.',
      ],
      [
        'A routine nasal glucose strip as a definitive substitute',
        'Glucose strips lack the specificity needed to replace specialized testing for a CSF leak.',
      ],
    ],
    1,
    'Beta-2 transferrin supports investigation of a cranial CSF leak; ocular-fluid contamination and uncommon transferrin variants can complicate interpretation.',
  ),
  item(
    'ubf-b7-017',
    'urine-body-fluids',
    'Serous fluids',
    'recall',
    295,
    'Chapter 3 - serous membrane physiology, explanation 234',
    'What is the normal role of the small amount of fluid between the visceral and parietal layers of a serous cavity?',
    [
      [
        'To make opposing organ surfaces adhere permanently',
        'Permanent adhesion would restrict movement rather than provide the normal low-friction interface.',
      ],
      [
        'To replace blood as the main oxygen carrier',
        'Blood hemoglobin carries oxygen; normal serous fluid does not replace that transport system.',
      ],
      [
        'To produce a rigid scaffold around each organ',
        'Serous fluid is a mobile lubricating layer, not a rigid structural scaffold.',
      ],
      [
        'To lubricate and cushion the surfaces as organs move',
        'A thin layer of serous fluid helps the visceral and parietal surfaces move smoothly against each other.',
      ],
    ],
    3,
    'Serous fluid normally supports low-friction movement; excess accumulation is an effusion, whose cause needs further evaluation.',
  ),
  item(
    'ubf-b7-018',
    'urine-body-fluids',
    'Serous fluids',
    'case',
    295,
    'Chapter 3 - chylous fluid confirmation, explanation 228',
    'A pleural effusion remains milky after centrifugation. Which lipoprotein finding most directly supports a chylous source rather than a cholesterol-rich pseudochylous effusion?',
    [
      [
        'Demonstration of chylomicrons in the fluid',
        'Chylomicrons are characteristic of chyle. Their demonstration helps distinguish a chylous effusion from a pseudochylous cholesterol-rich effusion.',
      ],
      [
        'Cholesterol crystals without demonstrated chylomicrons',
        'Cholesterol-rich material is more consistent with a pseudochylous process and does not establish chyle.',
      ],
      [
        'The milky appearance alone, without further testing',
        'Several materials can make an effusion appear milky; appearance alone cannot reliably distinguish these causes.',
      ],
      [
        'A low red-cell count as proof of chyle',
        'The red-cell count does not identify the lipoprotein source of a milky effusion.',
      ],
    ],
    0,
    'Chylomicron detection helps establish a chylous effusion; turbidity by itself does not.',
  ),
  item(
    'cc-b7-013',
    'chemistry',
    'Proteins',
    'case',
    201,
    'Chapter 2 - electrophoretic fraction calculation, explanation 161',
    'A serum electrophoresis trace has a gamma-region area of 18 units out of a total area of 120 units. Total protein is 8.0 g/dL. Assuming area is proportional to protein, what is the gamma-region concentration?',
    [
      [
        '0.15 g/dL',
        '18/120 is the fraction of total protein, not its concentration; it must still be multiplied by 8.0 g/dL.',
      ],
      ['1.2 g/dL', 'The gamma fraction is 18/120 = 0.15, and 0.15 times 8.0 g/dL = 1.2 g/dL.'],
      [
        '6.8 g/dL',
        'This is the concentration outside the gamma region: 8.0 minus 1.2, rather than the requested gamma fraction.',
      ],
      [
        '144 g/dL',
        'Multiplying 18 by 8.0 without dividing by total area ignores the fractional nature of the measurement.',
      ],
    ],
    1,
    'Convert an electrophoretic area into a fraction of total area, then multiply by total protein with its units.',
  ),
  item(
    'cc-b7-014',
    'chemistry',
    'Proteins',
    'recall',
    201,
    'Chapter 2 - amino-acid side chains, explanation 158',
    'A protein-chemistry exercise asks which amino-acid side chain supplies a free thiol group that can participate in disulfide-bond formation. Which amino acid fits?',
    [
      [
        'Methionine',
        'Methionine contains sulfur in a thioether, rather than the free thiol group characteristic of cysteine.',
      ],
      ['Lysine', 'Lysine has a basic amino-containing side chain, not a thiol group.'],
      [
        'Cysteine',
        'Cysteine contains a sulfhydryl or thiol group; oxidation of two cysteine residues can form a disulfide bond.',
      ],
      ['Phenylalanine', 'Phenylalanine has an aromatic side chain without sulfur.'],
    ],
    2,
    'Cysteine has a thiol group; the presence of sulfur in methionine does not make it a free-thiol amino acid.',
  ),
  item(
    'cc-b7-015',
    'chemistry',
    'Proteins',
    'case',
    201,
    'Chapter 2 - nephrotic electrophoretic pattern, explanation 163',
    'In a teaching example of substantial glomerular protein loss, serum electrophoresis shows reduced albumin. Which accompanying fraction increase is characteristic of the classic nephrotic pattern?',
    [
      [
        'An increased alpha-2 fraction',
        'A relatively prominent alpha-2 fraction can accompany the low albumin of a nephrotic electrophoretic pattern. The pattern must be interpreted with other findings.',
      ],
      [
        'A narrow monoclonal spike as an obligatory finding',
        'A monoclonal spike is not a required feature of nephrotic protein loss and needs its own investigation.',
      ],
      [
        'Absence of every globulin fraction',
        'A classic nephrotic pattern does not require all globulins to disappear.',
      ],
      [
        'An isolated increase in albumin',
        'The example specifies albumin loss, so an isolated albumin increase does not fit the described pattern.',
      ],
    ],
    0,
    'Low albumin with a prominent alpha-2 fraction is a classic nephrotic pattern, not a stand-alone diagnosis.',
  ),
  item(
    'cc-b7-016',
    'chemistry',
    'Acid-base and electrolytes',
    'case',
    207,
    'Chapter 2 - respiratory acidosis compensation, explanations 245-246',
    'A physiology model maintains increased PCO2 for several days while renal function remains intact. Which renal response tends to compensate for the respiratory acidosis?',
    [
      [
        'Increased urinary bicarbonate loss as the main response',
        'Bicarbonate loss would reduce buffer availability and aggravate, rather than compensate for, respiratory acidosis.',
      ],
      [
        'Complete elimination of CO2 by glomerular filtration',
        'Pulmonary ventilation is the principal route for CO2 elimination; glomerular filtration cannot replace it.',
      ],
      [
        'Suppression of all renal acid excretion',
        'Suppressing acid excretion would not provide the compensatory increase in bicarbonate.',
      ],
      [
        'Increased acid excretion and greater bicarbonate conservation/generation',
        'Over days, the kidneys compensate for sustained CO2 retention by increasing net acid excretion and raising plasma bicarbonate.',
      ],
    ],
    3,
    'Renal compensation for sustained respiratory acidosis raises bicarbonate; compensation does not itself remove the primary CO2-retention problem.',
  ),
  item(
    'cc-b7-017',
    'chemistry',
    'Acid-base and electrolytes',
    'recall',
    207,
    'Chapter 2 - total carbon dioxide, explanation 244',
    'In a routine serum total-CO2 result, which chemical species normally accounts for most of the measured total?',
    [
      [
        'Dissolved molecular oxygen',
        'Oxygen is not a form of carbon dioxide and does not account for serum total CO2.',
      ],
      [
        'Bicarbonate',
        'Bicarbonate is the predominant contributor to serum total CO2, which also includes smaller amounts of other dissolved CO2-related species.',
      ],
      [
        'Carboxyhemoglobin in red cells',
        'Carboxyhemoglobin is carbon monoxide bound to hemoglobin, not the main contributor to a serum total-CO2 measurement.',
      ],
      [
        'Carbon dioxide bound only to serum glucose',
        'CO2 binding to glucose is not the basis of the routine total-CO2 result.',
      ],
    ],
    1,
    'Serum total CO2 mainly reflects bicarbonate; it is not the same measurement as blood-gas PCO2.',
  ),
  item(
    'cc-b7-018',
    'chemistry',
    'Acid-base and electrolytes',
    'case',
    207,
    'Chapter 2 - metabolic alkalosis compensation, explanations 235-236',
    'A model begins with a primary rise in bicarbonate and an increased pH. With oxygenation otherwise adequate, which respiratory change tends to oppose this metabolic alkalosis?',
    [
      [
        'Increased ventilation that lowers PCO2',
        'Lowering PCO2 would raise the bicarbonate-to-CO2 ratio further and accentuate alkalemia.',
      ],
      [
        'Immediate conversion of all bicarbonate to oxygen',
        'Bicarbonate does not become oxygen as a respiratory compensation mechanism.',
      ],
      [
        'Reduced ventilation with a compensatory rise in PCO2',
        'Retaining some CO2 tends to lower the bicarbonate-to-CO2 ratio and oppose the pH rise. Physiologic limits restrict this compensation.',
      ],
      [
        'No possible influence of ventilation on pH',
        'Ventilation alters PCO2, which affects pH through the bicarbonate buffer system.',
      ],
    ],
    2,
    'Respiratory compensation for metabolic alkalosis tends to raise PCO2; it is limited and does not prove a simple disorder from one result.',
  ),
  item(
    'ibb-b7-013',
    'immunoserology-blood-banking',
    'Antiglobulin testing',
    'case',
    102,
    'Chapter 1 - DAT reagent specificity, explanation 162',
    "A polyspecific DAT is positive using a reagent containing anti-IgG and anti-C3d. Which follow-up can distinguish the type of coating detected on the patient's red cells?",
    [
      [
        'Reverse ABO grouping alone',
        'Reverse grouping examines plasma ABO antibodies; it does not separate IgG from C3d coating on the patient red cells.',
      ],
      [
        'Repeating the same polyspecific reagent without additional information',
        'The same polyspecific result cannot by itself distinguish which reagent specificity caused the positive reaction.',
      ],
      [
        'Testing with monospecific anti-IgG and monospecific anti-C3d',
        'Monospecific DAT reagents help determine whether IgG, complement, or both contribute to the positive polyspecific result.',
      ],
      [
        'Assuming every positive DAT establishes active hemolysis',
        'A positive DAT shows detectable red-cell coating; clinical and other laboratory findings are needed to assess hemolysis.',
      ],
    ],
    2,
    'Polyspecific DAT positivity can be characterized with monospecific reagents; red-cell coating alone is not proof of hemolysis.',
  ),
  item(
    'ibb-b7-014',
    'immunoserology-blood-banking',
    'Blood groups',
    'recall',
    102,
    'Chapter 1 - rare p phenotype, explanation 167',
    'A rare blood-group teaching case identifies the p phenotype, which lacks P1, P and Pk antigens. Which antibody specificity is classically associated with this phenotype?',
    [
      [
        'Anti-PP1Pk',
        'The rare p phenotype is classically associated with anti-PP1Pk, historically called anti-Tja, directed against antigens absent from these cells.',
      ],
      [
        'Anti-D as a necessary consequence of p',
        'D belongs to the Rh system; the p phenotype does not by itself determine D status or anti-D production.',
      ],
      [
        'Anti-A1 as the defining antibody of p',
        'Anti-A1 concerns ABO subgroups rather than the defining antibody association of the p phenotype.',
      ],
      [
        'Anti-Fya as the defining antibody of p',
        'Fya belongs to the Duffy system and is not the antibody that defines this rare association.',
      ],
    ],
    0,
    'Keep the rare p phenotype and anti-PP1Pk distinct from the separate ABO, Rh and Duffy systems.',
  ),
  item(
    'ibb-b7-015',
    'immunoserology-blood-banking',
    'Antiglobulin testing',
    'case',
    104,
    'Chapter 1 - blocked D phenomenon, explanation 184',
    'A newborn has strongly IgG-coated red cells and a discordant D-typing result. Maternal anti-D is demonstrated, and blocked D is being considered. What mechanism is proposed?',
    [
      [
        'Maternal antibody permanently removes the inherited RHD gene',
        "Antibody binding does not delete the newborn's inherited RHD gene.",
      ],
      [
        'All D-positive cells become genetically D-negative after birth',
        'D antigen expression does not normally change to a genetically D-negative state simply because birth has occurred.',
      ],
      [
        'A positive DAT proves no D antigen can be present',
        'A DAT detects red-cell coating and cannot establish absence of D antigen.',
      ],
      [
        'Bound maternal anti-D can hinder access of typing anti-D to D sites',
        'Heavy coating with maternal anti-D can obstruct reagent access and produce an apparently negative or weakened D-typing reaction. Resolve the discrepancy using a validated specialist procedure.',
      ],
    ],
    3,
    'Blocked D is a reagent-access problem associated with heavy anti-D coating; a discordant newborn result needs proper resolution.',
  ),
  item(
    'ibb-b7-016',
    'immunoserology-blood-banking',
    'Serologic methods',
    'recall',
    665,
    'Chapter 8 - precipitin curve, explanation 72',
    'In a classical precipitin curve using multivalent antigen and antibody, what characterizes the zone of equivalence?',
    [
      [
        'So much antibody that only small soluble complexes can form',
        'Marked antibody excess is the prozone, rather than the condition favoring maximal lattice precipitation.',
      ],
      [
        'A favorable antigen-to-antibody ratio for extensive lattice formation',
        'The equivalence zone favors large cross-linked complexes and maximal visible precipitation; it does not require equal masses or identical molecule counts.',
      ],
      [
        'Antigen excess that prevents all antibody binding',
        'Antigen excess can limit lattice formation, but it does not define equivalence or necessarily prevent every binding event.',
      ],
      [
        'An absence of any antigen-specific antibody',
        'Without an appropriate antibody, a specific antigen-antibody precipitin lattice cannot form.',
      ],
    ],
    1,
    'Equivalence refers to a favorable binding-site ratio for lattice formation, not a universal equal concentration of antigen and antibody.',
  ),
  item(
    'ibb-b7-017',
    'immunoserology-blood-banking',
    'Serologic methods',
    'case',
    665,
    'Chapter 8 - double diffusion, explanation 74',
    'Two antigens diffuse toward a shared antiserum in agar. Their precipitin lines fuse, but a single spur extends beyond the fused region. Which antigenic relationship is indicated?',
    [
      ['Complete identity', 'Complete identity produces a smooth fused line without a spur.'],
      [
        'Complete nonidentity',
        'Nonidentity produces crossing independent lines rather than fusion with a spur.',
      ],
      [
        'Partial identity',
        'A fused line with a spur indicates shared determinants plus additional determinants in one antigen that are recognized by the antiserum.',
      ],
      [
        "Proof of the patient's antibody concentration",
        'The line relationship describes antigenic relatedness, not a quantitative patient antibody concentration.',
      ],
    ],
    2,
    'In double diffusion, fusion with a spur indicates partial identity; smooth fusion and crossing lines represent different relationships.',
  ),
  item(
    'ibb-b7-018',
    'immunoserology-blood-banking',
    'Serologic methods',
    'case',
    665,
    'Chapter 8 - serial dilution, explanation 78',
    'A serum dilution series begins with 0.1 mL serum plus 0.7 mL diluent. Each next tube receives equal volumes of the preceding dilution and fresh diluent. What dilution is present in the third tube?',
    [
      [
        '1:32',
        'The first tube is 1:8. Each equal-volume transfer makes a further twofold dilution: tube 2 is 1:16 and tube 3 is 1:32.',
      ],
      [
        '1:8',
        "This is the starting tube's dilution before the two additional twofold dilution steps.",
      ],
      ['1:16', "This is the second tube's dilution, after only one additional twofold step."],
      [
        '1:24',
        'Serial dilution factors multiply; adding eight to the denominator at each step is not valid here.',
      ],
    ],
    0,
    'Calculate the initial serum-to-total-volume dilution, then multiply by each subsequent dilution factor.',
  ),
];
