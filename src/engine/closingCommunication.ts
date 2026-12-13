import { ClinicalCase, ClosingCommunicationPrompt } from '../types/clinical';

export function getClosingPromptForCase(
  clinicalCase: ClinicalCase,
  selectedPrimaryDiagnosisId?: string,
): ClosingCommunicationPrompt {
  if (clinicalCase.closingPrompt) {
    return clinicalCase.closingPrompt;
  }

  const selectedDx = selectedPrimaryDiagnosisId
    ? clinicalCase.possibleDiagnoses.find(
        (d) => d.id === selectedPrimaryDiagnosisId,
      )
    : undefined;
  const dxName = selectedDx?.name ?? 'this working diagnosis';
  const isHighRisk = clinicalCase.hiddenDiagnosis.riskLevel === 'High';
  const hasContraindicated = clinicalCase.workupOptions.some(
    (w) => w.isContraindicated,
  );

  if (isHighRisk) {
    return {
      contextLabel: 'Safety disposition and shared decision-making',
      patientPushback:
        '"Wait, are you saying I cannot just take a prescription and go home right now? I do not want to cause a scene or be locked up."',
      options: [
        {
          id: 'close-therapeutic',
          text: `"I hear how frightening this feels, and my goal is not to punish or rush you. Because of what you shared today around ${dxName} and your immediate safety, let us walk through the stabilization plan together so we can keep you safe tonight."`,
          style: 'therapeutic',
          isRecommended: true,
          patientReaction:
            '"Okay... I am scared, honestly, and I appreciate you explaining why this matters instead of just brushing me off."',
          feedback:
            'Combines empathic validation with clear safety boundaries and collaborative transparency.',
        },
        {
          id: 'close-dismissive',
          text: '"That is hospital policy and completely non-negotiable, so we need to proceed with admission right now without arguing about the details."',
          style: 'dismissive',
          isRecommended: false,
          patientReaction:
            'The patient crosses their arms, looks away, and becomes visibly guarded.',
          feedback:
            'Authoritarian communication escalates resistance and damages therapeutic alliance during high-risk transitions.',
        },
        {
          id: 'close-acquiescent',
          text: '"If you give me your word right now that you will stay safe at home, I can skip urgent stabilization today and see you back in a month."',
          style: 'acquiescent',
          isRecommended: false,
          patientReaction:
            '"Sure, I promise, just write the prescription." (Leaves acute safety risk unaddressed.)',
          feedback:
            'No-harm verbal contracts are ineffective and unsafe when acute risk criteria are present.',
        },
      ],
    };
  }

  return {
    contextLabel: 'Diagnostic education and treatment alignment',
    patientPushback: hasContraindicated
      ? '"I am surprised you are recommending this workup instead of just giving me the quick medication I expected. Why cannot we just start that today?"'
      : `"So what does ${dxName} actually mean for me? Honestly, I am nervous about starting a new plan and whether this will really help."`,
    options: [
      {
        id: 'close-therapeutic',
        text: `"That is a completely fair question, and I want you to feel confident in every step we take. Based on your symptoms and screening results today, let us review why this plan fits ${dxName}, walk through the benefits and safety checks in plain language, and make sure it makes sense to you."`,
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for walking me through why it fits. That makes a lot more sense now, and I feel comfortable taking the next step."',
        feedback:
          'Demonstrates patient-centered psychoeducation, informed consent, and teach-back.',
      },
      {
        id: 'close-jargon',
        text: `"Per DSM-5-TR nosology for ${dxName}, the neurobiological pathophysiology and guideline algorithm mandate this exact sequence prior to any pharmacologic monotherapy."`,
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh... I do not really understand half of what you just said, I just hope it works."',
        feedback:
          'Heavy clinical jargon undermines health literacy and shared decision-making.',
      },
      {
        id: 'close-acquiescent',
        text: '"If you feel strongly about skipping those steps and starting the quick option you had in mind, I can go ahead and write whatever you prefer today."',
        style: 'acquiescent',
        isRecommended: false,
        patientReaction:
          '"Okay, great, thanks." (Patient leaves with an inappropriate or incomplete plan.)',
        feedback:
          'Yielding to patient preference when clinically unsafe or unindicated compromises evidence-based care.',
      },
    ],
  };
}
