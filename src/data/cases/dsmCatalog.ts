import { DiagnosisOption } from "../../types/clinical";

/**
 * Universal blinded DSM-5-TR diagnosis catalog deduplicated across all built-in cases.
 * Used in OSCE Exam Mode scratchpad so Turn 0 never leaks the narrow 4-5 candidate list.
 */
export const UNIVERSAL_DSM_CATALOG: DiagnosisOption[] = [
  {
    "id": "dsm-001",
    "name": "Postpartum \"Baby Blues\" (Normal Perinatal Adjustment)",
    "dsmCode": "O90.6",
    "category": "Adjustment & Perinatal States"
  },
  {
    "id": "dsm-002",
    "name": "Agoraphobia",
    "dsmCode": "F40.00",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-003",
    "name": "Generalized Anxiety Disorder",
    "dsmCode": "F41.1",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-004",
    "name": "Generalized Anxiety Disorder / Social Anxiety Disorder",
    "dsmCode": "F41.1",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-005",
    "name": "Panic Attack / Panic Disorder",
    "dsmCode": "F41.0",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-006",
    "name": "Panic Disorder",
    "dsmCode": "F41.0",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-007",
    "name": "Panic Disorder (Acute Rebound Flare)",
    "dsmCode": "F41.0",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-008",
    "name": "Panic Disorder with Agoraphobia",
    "dsmCode": "F41.0 / F40.00",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-009",
    "name": "Postoperative Adjustment / Acute Anxiety Reaction",
    "dsmCode": "F41.9",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-010",
    "name": "Separation Anxiety Disorder",
    "dsmCode": "F93.0",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-011",
    "name": "Social Anxiety Disorder",
    "dsmCode": "F40.10",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-012",
    "name": "Social Anxiety Disorder (Social Phobia)",
    "dsmCode": "F40.10",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-013",
    "name": "Specific Phobia, Blood-Injection-Injury Type",
    "dsmCode": "F40.230",
    "category": "Anxiety Disorders"
  },
  {
    "id": "dsm-014",
    "name": "Bipolar I Disorder, Current Episode Depressed",
    "dsmCode": "F31.32",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-015",
    "name": "Bipolar I Disorder, Current Episode Depressed, Severe, with Psychotic Features",
    "dsmCode": "F31.5",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-016",
    "name": "Bipolar I Disorder, Current Episode Depressed, With Psychotic Features",
    "dsmCode": "F31.4",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-017",
    "name": "Bipolar I Disorder, Current Episode Manic",
    "dsmCode": "F31.12",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-018",
    "name": "Bipolar I Disorder, Current Episode Manic or Mixed",
    "dsmCode": "F31.12",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-019",
    "name": "Bipolar I Disorder, Current Episode Manic with Psychotic Features",
    "dsmCode": "F31.2",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-020",
    "name": "Bipolar I Disorder, Current Episode Manic, Moderate-Severe",
    "dsmCode": "F31.12",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-021",
    "name": "Bipolar I Disorder, Current Episode Manic, with Psychotic Features",
    "dsmCode": "F31.2",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-022",
    "name": "Bipolar I Disorder, Manic Episode with Psychomotor Agitation",
    "dsmCode": "F31.12",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-023",
    "name": "Bipolar I Disorder, Pediatric Onset",
    "dsmCode": "F31.12",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-024",
    "name": "Bipolar I Disorder, Rapid Cycling",
    "dsmCode": "F31.9",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-025",
    "name": "Bipolar II Disorder",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-026",
    "name": "Bipolar II Disorder, Current Episode Depressed",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-027",
    "name": "Bipolar II Disorder, Current Episode Depressed (Peripartum)",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-028",
    "name": "Bipolar II Disorder, Current Episode Hypomanic",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-029",
    "name": "Bipolar II Disorder, Current Episode Hypomanic",
    "dsmCode": "F31.89",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-030",
    "name": "Bipolar II Disorder, Hypomanic Episode",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-031",
    "name": "Bipolar II Disorder, Rapid Cycling",
    "dsmCode": "F31.81",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-032",
    "name": "Cyclothymic Disorder",
    "dsmCode": "F34.0",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-033",
    "name": "Medication-Induced Bipolar and Related Disorder (Corticosteroids)",
    "dsmCode": "F19.94",
    "category": "Bipolar and Related Disorders"
  },
  {
    "id": "dsm-034",
    "name": "Catatonia Associated with Mood Disorder",
    "dsmCode": "F06.1",
    "category": "Catatonia & Movement Disorders"
  },
  {
    "id": "dsm-035",
    "name": "Malignant (Lethal) Catatonia",
    "dsmCode": "F06.1",
    "category": "Catatonia & Movement Disorders"
  },
  {
    "id": "dsm-036",
    "name": "Other Specified Anxiety Disorder (Ataque de Nervios Idiom of Distress)",
    "dsmCode": "F41.8",
    "category": "Cultural Concepts of Distress / Anxiety"
  },
  {
    "id": "dsm-037",
    "name": "Disruptive Mood Dysregulation Disorder",
    "dsmCode": "F34.81",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-038",
    "name": "Disruptive Mood Dysregulation Disorder (DMDD)",
    "dsmCode": "F34.81",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-039",
    "name": "Major Depressive Disorder",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-040",
    "name": "Major Depressive Disorder (Depressive Pseudodementia)",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-041",
    "name": "Major Depressive Disorder with Peripartum Onset (Non-Psychotic)",
    "dsmCode": "F32.9",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-042",
    "name": "Major Depressive Disorder with Premenstrual Exacerbation",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-043",
    "name": "Major Depressive Disorder with Psychotic Features",
    "dsmCode": "F32.3",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-044",
    "name": "Major Depressive Disorder without Catatonic Features",
    "dsmCode": "F33.2",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-045",
    "name": "Major Depressive Disorder, Mild",
    "dsmCode": "F32.0",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-046",
    "name": "Major Depressive Disorder, Moderate",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-047",
    "name": "Major Depressive Disorder, Moderate, with Anxious Distress",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-048",
    "name": "Major Depressive Disorder, Pediatric",
    "dsmCode": "F32.0",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-049",
    "name": "Major Depressive Disorder, Pediatric Irritability Presentation",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-050",
    "name": "Major Depressive Disorder, Peripartum Onset (with Obsessional Features)",
    "dsmCode": "F53.0",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-051",
    "name": "Major Depressive Disorder, Recurrent",
    "dsmCode": "F33.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-052",
    "name": "Major Depressive Disorder, Recurrent (Treatment-Resistant)",
    "dsmCode": "F33.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-053",
    "name": "Major Depressive Disorder, Recurrent, Mild",
    "dsmCode": "F33.0",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-054",
    "name": "Major Depressive Disorder, Severe With Psychotic Features",
    "dsmCode": "F32.3",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-055",
    "name": "Major Depressive Disorder, Severe, Acute Suicidal Crisis",
    "dsmCode": "F32.2",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-056",
    "name": "Major Depressive Disorder, Severe, with Psychotic Features",
    "dsmCode": "F32.3",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-057",
    "name": "Major Depressive Disorder, Single Episode",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-058",
    "name": "Major Depressive Disorder, Single Episode",
    "dsmCode": "F32.9",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-059",
    "name": "Major Depressive Disorder, Single Episode, Mild",
    "dsmCode": "F32.0",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-060",
    "name": "Major Depressive Disorder, Single Episode, Moderate",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-061",
    "name": "Major Depressive Disorder, Single Episode, Moderate (Adolescent)",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-062",
    "name": "Major Depressive Disorder, With Atypical Features",
    "dsmCode": "F32.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-063",
    "name": "Persistent Depressive Disorder (Dysthymia)",
    "dsmCode": "F34.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-064",
    "name": "Persistent Depressive Disorder with Intermittent MDE (\"Double Depression\")",
    "dsmCode": "F34.1",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-065",
    "name": "Premenstrual Dysphoric Disorder",
    "dsmCode": "F32.81",
    "category": "Depressive Disorders"
  },
  {
    "id": "dsm-066",
    "name": "Non-Disordered Overeating / Stress Eating",
    "dsmCode": "E66.9",
    "category": "Differential Non-Pathologic"
  },
  {
    "id": "dsm-067",
    "name": "Oppositional Defiant Disorder",
    "dsmCode": "F91.3",
    "category": "Disruptive, Impulse-Control, and Conduct Disorders"
  },
  {
    "id": "dsm-068",
    "name": "Dissociative Identity Disorder",
    "dsmCode": "F44.81",
    "category": "Dissociative Disorders"
  },
  {
    "id": "dsm-069",
    "name": "Anorexia Nervosa, Binge-Eating/Purging Type",
    "dsmCode": "F50.02",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-070",
    "name": "Anorexia Nervosa, Restricting Type",
    "dsmCode": "F50.01",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-071",
    "name": "Avoidant/Restrictive Food Intake Disorder (ARFID)",
    "dsmCode": "F50.82",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-072",
    "name": "Binge-Eating Disorder",
    "dsmCode": "F50.81",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-073",
    "name": "Binge-Eating Disorder, Moderate",
    "dsmCode": "F50.81",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-074",
    "name": "Bulimia Nervosa",
    "dsmCode": "F50.2",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-075",
    "name": "Bulimia Nervosa, Moderate",
    "dsmCode": "F50.2",
    "category": "Feeding and Eating Disorders"
  },
  {
    "id": "dsm-076",
    "name": "Uncontrolled Chronic Post-Surgical Pain without Opioid Use Disorder",
    "dsmCode": "G89.29",
    "category": "Medical / Pain Conditions"
  },
  {
    "id": "dsm-077",
    "name": "Uncomplicated Viral Gastroenteritis / Benign Lithium Tremor",
    "dsmCode": "A08.4",
    "category": "Medical & Infectious Disorders"
  },
  {
    "id": "dsm-078",
    "name": "CNS Infection / Sepsis (Meningitis or Encephalitis)",
    "dsmCode": "G03.9",
    "category": "Medical & Infectious Emergencies"
  },
  {
    "id": "dsm-079",
    "name": "Uncomplicated Diabetic Peripheral Neuropathy + Primary Mood Disorder",
    "dsmCode": "E11.42",
    "category": "Medical & Metabolic Disorders"
  },
  {
    "id": "dsm-080",
    "name": "Depressive & Neurocognitive Syndrome Due to Vitamin B12 Deficiency",
    "dsmCode": "F06.31",
    "category": "Medical & Metabolic Mimics"
  },
  {
    "id": "dsm-081",
    "name": "Postpartum Delirium / Autoimmune Encephalitis / Thyroiditis",
    "dsmCode": "F05",
    "category": "Medical & Neurocognitive Emergencies"
  },
  {
    "id": "dsm-082",
    "name": "Serotonin Toxicity",
    "dsmCode": "T43.205A",
    "category": "Medical Emergencies"
  },
  {
    "id": "dsm-083",
    "name": "Anxiety / Autonomic Storm Due to Hyperthyroidism",
    "dsmCode": "F06.4",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-084",
    "name": "Anxiety Disorder Due to Another Medical Condition (Hyperthyroidism)",
    "dsmCode": "F06.4",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-085",
    "name": "Anxiety Disorder Due to Hyperthyroidism",
    "dsmCode": "F06.4",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-086",
    "name": "Bipolar-Like Disorder Due to Hyperthyroidism",
    "dsmCode": "F06.33",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-087",
    "name": "Cardiac Arrhythmia / Hyperthyroidism",
    "dsmCode": "F06.4",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-088",
    "name": "Depressive Disorder Due to Hypothyroidism",
    "dsmCode": "F06.32",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-089",
    "name": "Depressive Disorder Due to Hypothyroidism / Perimenstrual Anemia",
    "dsmCode": "F06.32",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-090",
    "name": "Depressive Disorder Due to Postpartum Thyroiditis",
    "dsmCode": "F06.32",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-091",
    "name": "Functional Abdominal Pain / Pediatric Gastritis",
    "dsmCode": "R10.84",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-092",
    "name": "Gastroesophageal Reflux / Functional Vomiting",
    "dsmCode": "K21.9",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-093",
    "name": "Hypothyroidism Presenting with Weight Gain & Fatigue",
    "dsmCode": "E03.9",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-094",
    "name": "Orthostatic Hypotension / Cardiac Syncope of Pregnancy",
    "dsmCode": "O99.41",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-095",
    "name": "Uncomplicated Viral Pharyngitis / Influenza",
    "dsmCode": "J02.9",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-096",
    "name": "Weight Loss Secondary to Hyperthyroidism or Occult Medical Illness",
    "dsmCode": "F06.30",
    "category": "Medical Mimics"
  },
  {
    "id": "dsm-097",
    "name": "Acute Anticholinergic Toxicity",
    "dsmCode": "T43.605A",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-098",
    "name": "Lithium Toxicity (Medication Adverse Effect / Medical Emergency)",
    "dsmCode": "T43.595A",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-099",
    "name": "Medication-Induced Serotonin Syndrome",
    "dsmCode": "T43.205A",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-100",
    "name": "Medication-Induced Serotonin Syndrome (Medical Emergency)",
    "dsmCode": "T43.205A",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-101",
    "name": "Neuroleptic Malignant Syndrome (Medical Emergency)",
    "dsmCode": "G21.0",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-102",
    "name": "Neuroleptic Malignant Syndrome (NMS)",
    "dsmCode": "G21.0",
    "category": "Medication-Induced Medical Emergencies"
  },
  {
    "id": "dsm-103",
    "name": "Acute Antipsychotic-Induced Dystonia / Parkinsonism",
    "dsmCode": "G24.02",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-104",
    "name": "Medication-Induced Acute Akathisia",
    "dsmCode": "G25.71",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-105",
    "name": "Medication-Induced Acute Dystonia",
    "dsmCode": "G24.02",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-106",
    "name": "Medication-Induced Akathisia",
    "dsmCode": "G25.71",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-107",
    "name": "Medication-Induced Parkinsonism",
    "dsmCode": "G21.11",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-108",
    "name": "Neuroleptic Malignant Syndrome (Early)",
    "dsmCode": "G21.0",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-109",
    "name": "Tardive Dyskinesia",
    "dsmCode": "G24.01",
    "category": "Medication-Induced Movement Disorders"
  },
  {
    "id": "dsm-110",
    "name": "Antidepressant Discontinuation Syndrome",
    "dsmCode": "T43.205D",
    "category": "Medication-Induced Syndromes"
  },
  {
    "id": "dsm-111",
    "name": "Hypoactive Delirium / Non-Convulsive Status Epilepticus",
    "dsmCode": "R41.0",
    "category": "Neurocognitive & Medical Emergencies"
  },
  {
    "id": "dsm-112",
    "name": "Huntington Disease / Hereditary Chorea",
    "dsmCode": "G10",
    "category": "Neurocognitive & Movement Mimics"
  },
  {
    "id": "dsm-113",
    "name": "Acute Delirium (Hyperactive or Fluctuating)",
    "dsmCode": "F05",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-114",
    "name": "Delirium",
    "dsmCode": "F05",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-115",
    "name": "Delirium Due to Multiple Etiologies (UTI & Anticholinergic Toxicity)",
    "dsmCode": "F05",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-116",
    "name": "Major Neurocognitive Disorder (Alzheimer Type)",
    "dsmCode": "F02.80",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-117",
    "name": "Major Neurocognitive Disorder (Alzheimer's Dementia)",
    "dsmCode": "F02.80",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-118",
    "name": "Major Neurocognitive Disorder Due to Alzheimer's Disease",
    "dsmCode": "F02.81",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-119",
    "name": "Major Neurocognitive Disorder Due to Alzheimer's Disease",
    "dsmCode": "G30.9",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-120",
    "name": "Major Neurocognitive Disorder Due to Parkinson's Disease",
    "dsmCode": "G20",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-121",
    "name": "Major Neurocognitive Disorder with Lewy Bodies",
    "dsmCode": "G31.83",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-122",
    "name": "Major or Mild Neurocognitive Disorder (Alzheimer's Type)",
    "dsmCode": "G31.84",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-123",
    "name": "Major Vascular Neurocognitive Disorder",
    "dsmCode": "F01.51",
    "category": "Neurocognitive Disorders"
  },
  {
    "id": "dsm-124",
    "name": "Attention-Deficit/Hyperactivity Disorder",
    "dsmCode": "F90.2",
    "category": "Neurodevelopmental Disorders"
  },
  {
    "id": "dsm-125",
    "name": "Attention-Deficit/Hyperactivity Disorder, Adult",
    "dsmCode": "F90.2",
    "category": "Neurodevelopmental Disorders"
  },
  {
    "id": "dsm-126",
    "name": "Attention-Deficit/Hyperactivity Disorder, Adult Presentation",
    "dsmCode": "F90.2",
    "category": "Neurodevelopmental Disorders"
  },
  {
    "id": "dsm-127",
    "name": "Attention-Deficit/Hyperactivity Disorder, Combined Presentation",
    "dsmCode": "F90.2",
    "category": "Neurodevelopmental Disorders"
  },
  {
    "id": "dsm-128",
    "name": "Autism Spectrum Disorder, Level 1",
    "dsmCode": "F84.0",
    "category": "Neurodevelopmental Disorders"
  },
  {
    "id": "dsm-129",
    "name": "Essential Tremor",
    "dsmCode": "G25.0",
    "category": "Neurological / Medical Mimics"
  },
  {
    "id": "dsm-130",
    "name": "Acute Cerebellar Stroke / Posterior Circulation TIA",
    "dsmCode": "I63.9",
    "category": "Neurological Emergencies"
  },
  {
    "id": "dsm-131",
    "name": "Acute Stroke / Spinal Myelopathy / Demyelinating Disease",
    "dsmCode": "G95.9",
    "category": "Neurological Medical Mimics"
  },
  {
    "id": "dsm-132",
    "name": "Body Dysmorphic Disorder, With Poor Insight",
    "dsmCode": "F45.22",
    "category": "Obsessive-Compulsive and Related Disorders"
  },
  {
    "id": "dsm-133",
    "name": "Hoarding Disorder, With Fair Insight",
    "dsmCode": "F42.3",
    "category": "Obsessive-Compulsive and Related Disorders"
  },
  {
    "id": "dsm-134",
    "name": "Obsessive-Compulsive Disorder, With Good Insight",
    "dsmCode": "F42.2",
    "category": "Obsessive-Compulsive and Related Disorders"
  },
  {
    "id": "dsm-135",
    "name": "Obsessive-Compulsive Disorder",
    "dsmCode": "F42.2",
    "category": "Obsessive-Compulsive Disorders"
  },
  {
    "id": "dsm-136",
    "name": "Obsessive-Compulsive Disorder, Peripartum Onset (Ego-Dystonic)",
    "dsmCode": "F42.2",
    "category": "Obsessive-Compulsive Disorders"
  },
  {
    "id": "dsm-137",
    "name": "Borderline Personality Traits / Non-Suicidal Self-Injury",
    "dsmCode": "Z91.5",
    "category": "Other Conditions"
  },
  {
    "id": "dsm-138",
    "name": "Malingering / Factitious Disorder",
    "dsmCode": "Z76.5",
    "category": "Other Conditions / Rule-Outs"
  },
  {
    "id": "dsm-139",
    "name": "Uncomplicated Bereavement (Normal Acute Grief)",
    "dsmCode": "Z63.4",
    "category": "Other Conditions / V-Codes"
  },
  {
    "id": "dsm-140",
    "name": "Uncomplicated Bereavement",
    "dsmCode": "Z63.4",
    "category": "Other Conditions That May Be a Focus of Clinical Attention"
  },
  {
    "id": "dsm-141",
    "name": "Brief Psychotic Disorder / Mood Episode with Postpartum Psychosis (Psychiatric Emergency)",
    "dsmCode": "F53.1",
    "category": "Perinatal & Psychotic Disorders"
  },
  {
    "id": "dsm-142",
    "name": "Postpartum Blues (Normal Peripartum Adjustment)",
    "dsmCode": "Z39.2",
    "category": "Peripartum Conditions"
  },
  {
    "id": "dsm-143",
    "name": "Avoidant Personality Disorder",
    "dsmCode": "F60.6",
    "category": "Personality Disorders"
  },
  {
    "id": "dsm-144",
    "name": "Borderline Personality Disorder",
    "dsmCode": "F60.3",
    "category": "Personality Disorders"
  },
  {
    "id": "dsm-145",
    "name": "Borderline Personality Disorder / Emerging Personality Pathology",
    "dsmCode": "F60.3",
    "category": "Personality Disorders"
  },
  {
    "id": "dsm-146",
    "name": "Obsessive-Compulsive Personality Disorder",
    "dsmCode": "F60.5",
    "category": "Personality Disorders"
  },
  {
    "id": "dsm-147",
    "name": "Clozapine-Induced Agranulocytosis Risk (Medical Emergency)",
    "dsmCode": "D70.2",
    "category": "Psychopharmacology Medical Emergencies"
  },
  {
    "id": "dsm-148",
    "name": "Clozapine-Induced Myocarditis",
    "dsmCode": "I40.8",
    "category": "Psychopharmacology Medical Emergencies"
  },
  {
    "id": "dsm-149",
    "name": "Postpartum Psychosis (Brief Psychotic Disorder, Peripartum Onset)",
    "dsmCode": "F53.1",
    "category": "Psychotic Disorders"
  },
  {
    "id": "dsm-150",
    "name": "Brief Psychotic Disorder / Late-Onset Psychosis",
    "dsmCode": "F23",
    "category": "Schizophrenia Spectrum and Other Psychotic Disorders"
  },
  {
    "id": "dsm-151",
    "name": "Schizoaffective Disorder, Depressive Type",
    "dsmCode": "F25.1",
    "category": "Schizophrenia Spectrum and Other Psychotic Disorders"
  },
  {
    "id": "dsm-152",
    "name": "Unspecified Psychotic Disorder / Schizophrenia Spectrum",
    "dsmCode": "F29",
    "category": "Schizophrenia Spectrum and Other Psychotic Disorders"
  },
  {
    "id": "dsm-153",
    "name": "Brief Psychotic Disorder",
    "dsmCode": "F23",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-154",
    "name": "Delusional Disorder, Somatic Type",
    "dsmCode": "F22",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-155",
    "name": "Late-Onset Schizophrenia / Delusional Disorder",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-156",
    "name": "Primary Schizophrenia / Delusional Disorder",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-157",
    "name": "Schizoaffective Disorder, Bipolar Type",
    "dsmCode": "F25.0",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-158",
    "name": "Schizophrenia",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-159",
    "name": "Schizophrenia / Acute Psychotic Disorder",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-160",
    "name": "Schizophrenia, Acute Exacerbation / Relapse",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-161",
    "name": "Schizophrenia, First Episode",
    "dsmCode": "F20.9",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-162",
    "name": "Schizophreniform Disorder",
    "dsmCode": "F20.81",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-163",
    "name": "Worsening Psychotic Agitation / Schizophreniform Relapse",
    "dsmCode": "F20.81",
    "category": "Schizophrenia Spectrum Disorders"
  },
  {
    "id": "dsm-164",
    "name": "Circadian Rhythm Sleep-Wake Disorder, Delayed Sleep Phase Type",
    "dsmCode": "G47.21",
    "category": "Sleep-Wake Disorders"
  },
  {
    "id": "dsm-165",
    "name": "Insomnia Disorder",
    "dsmCode": "F51.01",
    "category": "Sleep-Wake Disorders"
  },
  {
    "id": "dsm-166",
    "name": "Insomnia Disorder, Persistent",
    "dsmCode": "F51.01",
    "category": "Sleep-Wake Disorders"
  },
  {
    "id": "dsm-167",
    "name": "Narcolepsy without Cataplexy",
    "dsmCode": "G47.419",
    "category": "Sleep-Wake Disorders"
  },
  {
    "id": "dsm-168",
    "name": "Obstructive Sleep Apnea",
    "dsmCode": "G47.33",
    "category": "Sleep-Wake Disorders"
  },
  {
    "id": "dsm-169",
    "name": "Obstructive Sleep Apnea Hypopnea (Medical Mimic of Depression)",
    "dsmCode": "G47.33",
    "category": "Sleep-Wake Disorders / Medical Mimics"
  },
  {
    "id": "dsm-170",
    "name": "Functional Neurological Symptom Disorder (With Attacks or Seizures)",
    "dsmCode": "F44.5",
    "category": "Somatic & Dissociative Disorders"
  },
  {
    "id": "dsm-171",
    "name": "Functional Neurological Symptom Disorder (Conversion Disorder)",
    "dsmCode": "F44.4",
    "category": "Somatic Symptom & Related Disorders"
  },
  {
    "id": "dsm-172",
    "name": "Factitious Disorder Imposed on Self",
    "dsmCode": "F68.10",
    "category": "Somatic Symptom and Related Disorders"
  },
  {
    "id": "dsm-173",
    "name": "Illness Anxiety Disorder (Care-Seeking Type)",
    "dsmCode": "F45.21",
    "category": "Somatic Symptom and Related Disorders"
  },
  {
    "id": "dsm-174",
    "name": "Illness Anxiety Disorder, Care-Seeking Type",
    "dsmCode": "F45.21",
    "category": "Somatic Symptom and Related Disorders"
  },
  {
    "id": "dsm-175",
    "name": "Somatic Symptom Disorder",
    "dsmCode": "F45.1",
    "category": "Somatic Symptom and Related Disorders"
  },
  {
    "id": "dsm-176",
    "name": "Somatic Symptom Disorder, Moderate (with Predominant Pain)",
    "dsmCode": "F45.1",
    "category": "Somatic Symptom and Related Disorders"
  },
  {
    "id": "dsm-177",
    "name": "Cannabis-Induced Psychotic Disorder",
    "dsmCode": "F12.159",
    "category": "Substance-Induced Disorders"
  },
  {
    "id": "dsm-178",
    "name": "Stimulant-Induced Psychotic Disorder",
    "dsmCode": "F15.159",
    "category": "Substance-Induced Disorders"
  },
  {
    "id": "dsm-179",
    "name": "Substance-Induced Mood Disorder with Psychotic Features",
    "dsmCode": "F19.14",
    "category": "Substance-Induced Disorders"
  },
  {
    "id": "dsm-180",
    "name": "Substance/Medication-Induced Anxiety Disorder (Caffeine)",
    "dsmCode": "F15.980",
    "category": "Substance-Induced Disorders"
  },
  {
    "id": "dsm-181",
    "name": "Substance/Medication-Induced Anxiety Disorder (Stimulant/Caffeine)",
    "dsmCode": "F15.980",
    "category": "Substance-Induced Disorders"
  },
  {
    "id": "dsm-182",
    "name": "Alcohol Use Disorder",
    "dsmCode": "F10.20",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-183",
    "name": "Alcohol Use Disorder, Mild",
    "dsmCode": "F10.10",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-184",
    "name": "Alcohol Use Disorder, Mild-Moderate",
    "dsmCode": "F10.10",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-185",
    "name": "Alcohol Use Disorder, Severe (Acute Withdrawal Risk)",
    "dsmCode": "F10.20",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-186",
    "name": "Alcohol Withdrawal Syndrome",
    "dsmCode": "F10.239",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-187",
    "name": "Cannabis or Stimulant Use Disorder",
    "dsmCode": "F12.10",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-188",
    "name": "Gambling Disorder, Moderate",
    "dsmCode": "F63.0",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-189",
    "name": "Opioid Use Disorder, Moderate to Severe",
    "dsmCode": "F11.20",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-190",
    "name": "Sedative, Hypnotic, or Anxiolytic Withdrawal",
    "dsmCode": "F13.239",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-191",
    "name": "Sedative, Hypnotic, or Anxiolytic Withdrawal (Severe Risk)",
    "dsmCode": "F13.239",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-192",
    "name": "Stimulant / Cocaine Intoxication",
    "dsmCode": "F15.129",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-193",
    "name": "Stimulant Use Disorder, Mild",
    "dsmCode": "F15.10",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-194",
    "name": "Stimulant Use Disorder, Severe",
    "dsmCode": "F15.20",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-195",
    "name": "Stimulant-Induced Bipolar Disorder",
    "dsmCode": "F15.24",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-196",
    "name": "Tobacco Use Disorder, Severe",
    "dsmCode": "F17.200",
    "category": "Substance-Related and Addictive Disorders"
  },
  {
    "id": "dsm-197",
    "name": "Acute Alcohol or Sedative Intoxication",
    "dsmCode": "F10.129",
    "category": "Substance-Related Disorders"
  },
  {
    "id": "dsm-198",
    "name": "Alcohol Use Disorder, Mild to Moderate",
    "dsmCode": "F10.20",
    "category": "Substance-Related Disorders"
  },
  {
    "id": "dsm-199",
    "name": "Substance/Medication-Induced Psychotic Disorder",
    "dsmCode": "F19.959",
    "category": "Substance-Related Disorders"
  },
  {
    "id": "dsm-200",
    "name": "Acute Stress Disorder",
    "dsmCode": "F43.0",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-201",
    "name": "Adjustment Disorder with Anxiety",
    "dsmCode": "F43.22",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-202",
    "name": "Adjustment Disorder with Depressed Mood",
    "dsmCode": "F43.21",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-203",
    "name": "Adjustment Disorder with Mixed Anxiety and Depressed Mood",
    "dsmCode": "F43.23",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-204",
    "name": "Posttraumatic Stress Disorder",
    "dsmCode": "F43.10",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-205",
    "name": "Posttraumatic Stress Disorder, with Dissociative Symptoms",
    "dsmCode": "F43.10",
    "category": "Trauma- and Stressor-Related Disorders"
  },
  {
    "id": "dsm-206",
    "name": "Prolonged Grief Disorder",
    "dsmCode": "F43.81",
    "category": "Trauma- and Stressor-Related Disorders"
  }
];
