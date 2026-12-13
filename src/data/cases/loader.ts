import { ClinicalCase } from '../../types/clinical';

type CaseModuleLoader = () => Promise<Record<string, ClinicalCase>>;

const CASE_LOADERS: Record<string, CaseModuleLoader> = {
  'case-01-bipolar2': () => import('./case01_bipolar2') as Promise<Record<string, ClinicalCase>>,
  'case-02-hyperthyroidism': () => import('./case02_hyperthyroidism') as Promise<Record<string, ClinicalCase>>,
  'case-03-mdd-vs-adhd': () => import('./case03_mdd_vs_adhd') as Promise<Record<string, ClinicalCase>>,
  'case-04-gad': () => import('./case04_gad') as Promise<Record<string, ClinicalCase>>,
  'case-05-panic-agoraphobia': () => import('./case05_panic_agoraphobia') as Promise<Record<string, ClinicalCase>>,
  'case-06-mdd-bereavement': () => import('./case06_mdd_bereavement') as Promise<Record<string, ClinicalCase>>,
  'case-07-ocd': () => import('./case07_ocd') as Promise<Record<string, ClinicalCase>>,
  'case-08-ptsd': () => import('./case08_ptsd') as Promise<Record<string, ClinicalCase>>,
  'case-09-social-anxiety': () => import('./case09_social_anxiety') as Promise<Record<string, ClinicalCase>>,
  'case-10-adjustment-disorder': () => import('./case10_adjustment_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-11-alcohol-use-withdrawal': () => import('./case11_alcohol_use_withdrawal') as Promise<Record<string, ClinicalCase>>,
  'case-12-adhd-combined': () => import('./case12_adhd_combined') as Promise<Record<string, ClinicalCase>>,
  'case-13-bipolar1-mania': () => import('./case13_bipolar1_mania') as Promise<Record<string, ClinicalCase>>,
  'case-14-peripartum-depression-ocd': () => import('./case14_peripartum_depression_ocd') as Promise<Record<string, ClinicalCase>>,
  'case-15-schizophrenia-first-episode': () => import('./case15_schizophrenia_first_episode') as Promise<Record<string, ClinicalCase>>,
  'case-16-borderline-pd': () => import('./case16_borderline_pd') as Promise<Record<string, ClinicalCase>>,
  'case-17-pdd-double-depression': () => import('./case17_pdd_double_depression') as Promise<Record<string, ClinicalCase>>,
  'case-18-anorexia-nervosa': () => import('./case18_anorexia_nervosa') as Promise<Record<string, ClinicalCase>>,
  'case-19-opioid-use-disorder': () => import('./case19_opioid_use_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-20-insomnia-disorder': () => import('./case20_insomnia_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-21-binge-eating-disorder': () => import('./case21_binge_eating_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-22-schizoaffective': () => import('./case22_schizoaffective') as Promise<Record<string, ClinicalCase>>,
  'case-23-alzheimers-ncd': () => import('./case23_alzheimers_ncd') as Promise<Record<string, ClinicalCase>>,
  'case-24-delirium': () => import('./case24_delirium') as Promise<Record<string, ClinicalCase>>,
  'case-25-serotonin-syndrome': () => import('./case25_serotonin_syndrome') as Promise<Record<string, ClinicalCase>>,
  'case-26-cannabis-psychosis': () => import('./case26_cannabis_psychosis') as Promise<Record<string, ClinicalCase>>,
  'case-27-somatic-symptom-disorder': () => import('./case27_somatic_symptom_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-28-ptsd-dissociative': () => import('./case28_ptsd_dissociative') as Promise<Record<string, ClinicalCase>>,
  'case-29-osa-medical-mimic': () => import('./case29_osa_medical_mimic') as Promise<Record<string, ClinicalCase>>,
  'case-30-bipolar1-psychotic-high-risk': () => import('./case30_bipolar1_psychotic_high_risk') as Promise<Record<string, ClinicalCase>>,
  'case-31-adolescent-mdd-nssi': () => import('./case31_adolescent_mdd_nssi') as Promise<Record<string, ClinicalCase>>,
  'case-32-separation-anxiety-child': () => import('./case32_separation_anxiety_child') as Promise<Record<string, ClinicalCase>>,
  'case-33-specific-phobia-medical': () => import('./case33_specific_phobia_medical') as Promise<Record<string, ClinicalCase>>,
  'case-34-pmdd': () => import('./case34_pmdd') as Promise<Record<string, ClinicalCase>>,
  'case-35-tobacco-use-cessation': () => import('./case35_tobacco_use_cessation') as Promise<Record<string, ClinicalCase>>,
  'case-36-bulimia-nervosa': () => import('./case36_bulimia_nervosa') as Promise<Record<string, ClinicalCase>>,
  'case-37-acute-stress-disorder': () => import('./case37_acute_stress_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-38-cyclothymic-disorder': () => import('./case38_cyclothymic_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-39-prolonged-grief-disorder': () => import('./case39_prolonged_grief_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-40-illness-anxiety-disorder': () => import('./case40_illness_anxiety_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-41-dmdd-pediatric': () => import('./case41_dmdd_pediatric') as Promise<Record<string, ClinicalCase>>,
  'case-42-akathisia-antipsychotic': () => import('./case42_akathisia_antipsychotic') as Promise<Record<string, ClinicalCase>>,
  'case-43-tardive-dyskinesia': () => import('./case43_tardive_dyskinesia') as Promise<Record<string, ClinicalCase>>,
  'case-44-benzodiazepine-withdrawal': () => import('./case44_benzodiazepine_withdrawal') as Promise<Record<string, ClinicalCase>>,
  'case-45-stimulant-use-disorder': () => import('./case45_stimulant_use_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-46-bdd-body-dysmorphic': () => import('./case46_bdd_body_dysmorphic') as Promise<Record<string, ClinicalCase>>,
  'case-47-hoarding-disorder': () => import('./case47_hoarding_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-48-autism-adult-camouflage': () => import('./case48_autism_adult_camouflage') as Promise<Record<string, ClinicalCase>>,
  'case-49-gambling-disorder': () => import('./case49_gambling_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-50-steroid-induced-mania': () => import('./case50_steroid_induced_mania') as Promise<Record<string, ClinicalCase>>,
  'case-51-nms-emergency': () => import('./case51_nms_emergency') as Promise<Record<string, ClinicalCase>>,
  'case-52-lithium-toxicity': () => import('./case52_lithium_toxicity') as Promise<Record<string, ClinicalCase>>,
  'case-53-catatonia-lorazepam': () => import('./case53_catatonia_lorazepam') as Promise<Record<string, ClinicalCase>>,
  'case-54-lewy-body-dementia': () => import('./case54_lewy_body_dementia') as Promise<Record<string, ClinicalCase>>,
  'case-55-b12-deficiency-mimic': () => import('./case55_b12_deficiency_mimic') as Promise<Record<string, ClinicalCase>>,
  'case-56-cultural-formulation-ataque': () => import('./case56_cultural_formulation_ataque') as Promise<Record<string, ClinicalCase>>,
  'case-57-postpartum-psychosis': () => import('./case57_postpartum_psychosis') as Promise<Record<string, ClinicalCase>>,
  'case-58-clozapine-agranulocytosis': () => import('./case58_clozapine_agranulocytosis') as Promise<Record<string, ClinicalCase>>,
  'case-59-functional-neurological-disorder': () => import('./case59_functional_neurological_disorder') as Promise<Record<string, ClinicalCase>>,
  'case-60-pediatric-suicidal-crisis-safety': () => import('./case60_pediatric_suicidal_crisis_safety') as Promise<Record<string, ClinicalCase>>,
};

const caseCache = new Map<string, ClinicalCase>();

export async function loadBuiltInCase(
  caseId: string,
): Promise<ClinicalCase | undefined> {
  const cached = caseCache.get(caseId);
  if (cached) return cached;

  const loader = CASE_LOADERS[caseId];
  if (!loader) return undefined;

  const mod = await loader();
  const clinicalCase = Object.values(mod).find(
    (v): v is ClinicalCase =>
      Boolean(v && typeof v === 'object' && 'id' in v && 'questions' in v),
  );
  if (clinicalCase) {
    caseCache.set(caseId, clinicalCase);
  }
  return clinicalCase;
}
