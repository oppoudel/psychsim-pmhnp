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
          text: `Validate their fear transparently, explain that your top priority is keeping them safe tonight based on what they shared about ${dxName}, and collaborate on next safety steps and medical stabilization.`,
          style: 'therapeutic',
          isRecommended: true,
          patientReaction:
            '"Okay... I am scared, honestly, and I appreciate you explaining why this matters instead of just rushing me out."',
          feedback:
            'Combines empathic validation with clear safety boundaries and collaborative transparency.',
        },
        {
          id: 'close-dismissive',
          text: '"That is hospital policy and non-negotiable, so we need to proceed immediately without arguing about it."',
          style: 'dismissive',
          isRecommended: false,
          patientReaction:
            'The patient crosses their arms, looks away, and becomes visibly guarded.',
          feedback:
            'Authoritarian communication escalates resistance and damages therapeutic alliance during high-risk transitions.',
        },
        {
          id: 'close-acquiescent',
          text: '"If you promise me right now that you will stay safe, I suppose we can skip urgent stabilization and follow up next month."',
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
        text: `Acknowledge their concern warmly, explain in plain language how their history and screening findings point to ${dxName}, review risks/benefits and timeline together, and check their understanding.`,
        style: 'therapeutic',
        isRecommended: true,
        patientReaction:
          '"Thank you for walking me through why it fits. That makes a lot more sense now, and I feel comfortable taking the next step."',
        feedback:
          'Demonstrates patient-centered psychoeducation, informed consent, and teach-back.',
      },
      {
        id: 'close-jargon',
        text: `"Per DSM-5-TR criteria for ${dxName}, the pathophysiology and guideline algorithm require this protocol before any monotherapy."`,
        style: 'jargon',
        isRecommended: false,
        patientReaction:
          '"Uh... I do not really understand half of what you just said, I just hope it works."',
        feedback:
          'Heavy clinical jargon undermines health literacy and shared decision-making.',
      },
      {
        id: 'close-acquiescent',
        text: '"If you feel strongly about doing it your way instead, I can go ahead and write whatever you prefer today."',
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
