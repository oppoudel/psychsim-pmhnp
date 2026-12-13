import { ClinicalCase } from '../../types/clinical';
import { case01Bipolar2 } from './case01_bipolar2';
import { case02Hyperthyroidism } from './case02_hyperthyroidism';
import { case03MddVsAdhd } from './case03_mdd_vs_adhd';
import { case04Gad } from './case04_gad';
import { case05PanicAgoraphobia } from './case05_panic_agoraphobia';
import { case06MddBereavement } from './case06_mdd_bereavement';
import { case07Ocd } from './case07_ocd';
import { case08Ptsd } from './case08_ptsd';
import { case09SocialAnxiety } from './case09_social_anxiety';
import { case10AdjustmentDisorder } from './case10_adjustment_disorder';
import { case11AlcoholUseWithdrawal } from './case11_alcohol_use_withdrawal';
import { case12AdhdCombined } from './case12_adhd_combined';
import { case13Bipolar1Mania } from './case13_bipolar1_mania';
import { case14PeripartumDepressionOcd } from './case14_peripartum_depression_ocd';
import { case15SchizophreniaFirstEpisode } from './case15_schizophrenia_first_episode';
import { case16BorderlinePd } from './case16_borderline_pd';
import { case17PddDoubleDepression } from './case17_pdd_double_depression';
import { case18AnorexiaNervosa } from './case18_anorexia_nervosa';
import { case19OpioidUseDisorder } from './case19_opioid_use_disorder';
import { case20InsomniaDisorder } from './case20_insomnia_disorder';
import { case21BingeEatingDisorder } from './case21_binge_eating_disorder';
import { case22Schizoaffective } from './case22_schizoaffective';
import { case23AlzheimersNcd } from './case23_alzheimers_ncd';
import { case24Delirium } from './case24_delirium';
import { case25SerotoninSyndrome } from './case25_serotonin_syndrome';
import { case26CannabisPsychosis } from './case26_cannabis_psychosis';
import { case27SomaticSymptomDisorder } from './case27_somatic_symptom_disorder';
import { case28PtsdDissociative } from './case28_ptsd_dissociative';
import { case29OsaMedicalMimic } from './case29_osa_medical_mimic';
import { case30Bipolar1PsychoticHighRisk } from './case30_bipolar1_psychotic_high_risk';
import { case31AdolescentMddNssi } from './case31_adolescent_mdd_nssi';
import { case32SeparationAnxietyChild } from './case32_separation_anxiety_child';
import { case33SpecificPhobiaMedical } from './case33_specific_phobia_medical';
import { case34Pmdd } from './case34_pmdd';
import { case35TobaccoUseCessation } from './case35_tobacco_use_cessation';
import { case36BulimiaNervosa } from './case36_bulimia_nervosa';
import { case37AcuteStressDisorder } from './case37_acute_stress_disorder';
import { case38CyclothymicDisorder } from './case38_cyclothymic_disorder';
import { case39ProlongedGriefDisorder } from './case39_prolonged_grief_disorder';
import { case40IllnessAnxietyDisorder } from './case40_illness_anxiety_disorder';
import { case41DmddPediatric } from './case41_dmdd_pediatric';
import { case42AkathisiaAntipsychotic } from './case42_akathisia_antipsychotic';
import { case43TardiveDyskinesia } from './case43_tardive_dyskinesia';
import { case44BenzodiazepineWithdrawal } from './case44_benzodiazepine_withdrawal';
import { case45StimulantUseDisorder } from './case45_stimulant_use_disorder';
import { case46BddBodyDysmorphic } from './case46_bdd_body_dysmorphic';
import { case47HoardingDisorder } from './case47_hoarding_disorder';
import { case48AutismAdultCamouflage } from './case48_autism_adult_camouflage';
import { case49GamblingDisorder } from './case49_gambling_disorder';
import { case50SteroidInducedMania } from './case50_steroid_induced_mania';
import { case51NmsEmergency } from './case51_nms_emergency';
import { case52LithiumToxicity } from './case52_lithium_toxicity';
import { case53CatatoniaLorazepam } from './case53_catatonia_lorazepam';
import { case54LewyBodyDementia } from './case54_lewy_body_dementia';
import { case55B12DeficiencyMimic } from './case55_b12_deficiency_mimic';
import { case56CulturalFormulationAtaque } from './case56_cultural_formulation_ataque';
import { case57PostpartumPsychosis } from './case57_postpartum_psychosis';
import { case58ClozapineAgranulocytosis } from './case58_clozapine_agranulocytosis';
import { case59FunctionalNeurologicalDisorder } from './case59_functional_neurological_disorder';
import { case60PediatricSuicidalCrisisSafety } from './case60_pediatric_suicidal_crisis_safety';

export const BUILT_IN_CASES: ClinicalCase[] = [
  case01Bipolar2,
  case02Hyperthyroidism,
  case03MddVsAdhd,
  case04Gad,
  case05PanicAgoraphobia,
  case06MddBereavement,
  case07Ocd,
  case08Ptsd,
  case09SocialAnxiety,
  case10AdjustmentDisorder,
  case11AlcoholUseWithdrawal,
  case12AdhdCombined,
  case13Bipolar1Mania,
  case14PeripartumDepressionOcd,
  case15SchizophreniaFirstEpisode,
  case16BorderlinePd,
  case17PddDoubleDepression,
  case18AnorexiaNervosa,
  case19OpioidUseDisorder,
  case20InsomniaDisorder,
  case21BingeEatingDisorder,
  case22Schizoaffective,
  case23AlzheimersNcd,
  case24Delirium,
  case25SerotoninSyndrome,
  case26CannabisPsychosis,
  case27SomaticSymptomDisorder,
  case28PtsdDissociative,
  case29OsaMedicalMimic,
  case30Bipolar1PsychoticHighRisk,
  case31AdolescentMddNssi,
  case32SeparationAnxietyChild,
  case33SpecificPhobiaMedical,
  case34Pmdd,
  case35TobaccoUseCessation,
  case36BulimiaNervosa,
  case37AcuteStressDisorder,
  case38CyclothymicDisorder,
  case39ProlongedGriefDisorder,
  case40IllnessAnxietyDisorder,
  case41DmddPediatric,
  case42AkathisiaAntipsychotic,
  case43TardiveDyskinesia,
  case44BenzodiazepineWithdrawal,
  case45StimulantUseDisorder,
  case46BddBodyDysmorphic,
  case47HoardingDisorder,
  case48AutismAdultCamouflage,
  case49GamblingDisorder,
  case50SteroidInducedMania,
  case51NmsEmergency,
  case52LithiumToxicity,
  case53CatatoniaLorazepam,
  case54LewyBodyDementia,
  case55B12DeficiencyMimic,
  case56CulturalFormulationAtaque,
  case57PostpartumPsychosis,
  case58ClozapineAgranulocytosis,
  case59FunctionalNeurologicalDisorder,
  case60PediatricSuicidalCrisisSafety,
];
