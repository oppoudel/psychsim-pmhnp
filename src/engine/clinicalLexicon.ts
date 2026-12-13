/**
 * Deterministic clinical vocabulary, lightweight stemmer, and psychiatric
 * synonym clusters used by the zero-AI Type-to-Ask intent matcher.
 */

export const STOP_WORDS: ReadonlySet<string> = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'being',
  'have',
  'has',
  'had',
  'do',
  'does',
  'did',
  'will',
  'would',
  'could',
  'should',
  'can',
  'may',
  'might',
  'you',
  'your',
  'yourself',
  'i',
  'me',
  'my',
  'we',
  'they',
  'them',
  'their',
  'it',
  'its',
  'this',
  'that',
  'these',
  'those',
  'of',
  'to',
  'in',
  'on',
  'at',
  'for',
  'from',
  'with',
  'about',
  'into',
  'through',
  'during',
  'before',
  'after',
  'and',
  'or',
  'but',
  'if',
  'so',
  'than',
  'then',
  'just',
  'really',
  'very',
  'any',
  'some',
  'more',
  'most',
  'what',
  'when',
  'where',
  'who',
  'why',
  'how',
  'tell',
  'describe',
  'explain',
  'ask',
  'like',
  'kind',
  'sort',
  'ever',
  'currently',
  'lately',
  'recently',
  'there',
  'here',
  'get',
  'got',
  'getting',
  'feel',
  'feeling',
  'felt',
  'notice',
  'noticed',
  'noticing',
  'seem',
  'seemed',
  'much',
  'many',
  'often',
  'too',
]);

export const CLINICAL_SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ['suicide', 'suicidal', 'kill', 'ending', 'dead', 'death', 'die', 'dying', 'selfharm', 'hurt', 'harm', 'hopeless'],
  ['plan', 'method', 'means', 'firearm', 'gun', 'weapon', 'pills', 'stockpile', 'access', 'intent', 'rehearsal'],
  ['protective', 'reason', 'living', 'anchor', 'deterrent', 'children', 'kids', 'family'],
  ['violence', 'violent', 'homicide', 'homicidal', 'hurt', 'attack', 'angry', 'rage', 'threaten'],
  ['mania', 'manic', 'hypomania', 'hypomanic', 'highs', 'elevated', 'euphoric', 'revved', 'wired', 'invincible'],
  ['sleep', 'insomnia', 'rest', 'sleeping', 'awake', 'nap', 'slept', 'tired', 'fatigue', 'exhausted'],
  ['energy', 'energetic', 'active', 'projects', 'productive', 'driven', 'goal'],
  ['racing', 'fast', 'rapid', 'pressured', 'thoughts', 'mind', 'slow', 'talkative'],
  ['spending', 'spend', 'money', 'shopping', 'gamble', 'gambling', 'debt', 'impulsive', 'reckless'],
  ['depressed', 'depression', 'sad', 'down', 'low', 'empty', 'blue', 'tearful', 'crying'],
  ['anhedonia', 'interest', 'pleasure', 'enjoy', 'enjoyment', 'hobbies', 'joy', 'pointless'],
  ['guilt', 'worthless', 'blame', 'failure', 'burden', 'shame'],
  ['appetite', 'eating', 'food', 'eat', 'weight', 'loss', 'lost', 'lose', 'pounds', 'gain', 'hungry'],
  ['anxiety', 'anxious', 'worry', 'worrying', 'nervous', 'tense', 'dread', 'onedge', 'fear'],
  ['panic', 'attack', 'heart', 'racing', 'palpitations', 'chest', 'breath', 'shortness', 'dizzy', 'choking'],
  ['avoid', 'avoidance', 'leaving', 'house', 'crowds', 'social', 'embarrassment', 'judged'],
  ['obsessions', 'obsession', 'intrusive', 'unwanted', 'compulsions', 'compulsion', 'ritual', 'checking', 'washing', 'counting', 'hoarding', 'discard', 'clutter'],
  ['body', 'appearance', 'mirror', 'flaw', 'ugly', 'defect', 'skin'],
  ['hallucinations', 'hallucination', 'voices', 'hearing', 'seeing', 'visions', 'whispering', 'shadows'],
  ['delusions', 'delusion', 'paranoia', 'paranoid', 'spying', 'following', 'camera', 'watched', 'telepathy', 'planted'],
  ['trauma', 'traumatic', 'assault', 'accident', 'combat', 'abuse', 'ptsd', 'flashback', 'nightmare', 'triggered', 'hypervigilant', 'startle'],
  ['dissociation', 'detached', 'unreal', 'numb', 'blank', 'blackout', 'amnesia', 'derealization', 'depersonalization'],
  ['grief', 'loss', 'bereavement', 'died', 'funeral', 'mourning', 'miss'],
  ['alcohol', 'drinking', 'drink', 'beer', 'wine', 'liquor', 'sober', 'craving', 'tolerance', 'dt', 'ciwa'],
  ['withdrawal', 'shakes', 'shaking', 'tremor', 'sweating', 'nausea', 'vomiting', 'seizure'],
  ['opioid', 'heroin', 'fentanyl', 'oxycodone', 'painkiller', 'kratom', 'methadone', 'buprenorphine', 'naloxone'],
  ['benzodiazepine', 'benzo', 'xanax', 'ativan', 'klonopin', 'valium', 'lorazepam', 'alprazolam'],
  ['cannabis', 'marijuana', 'weed', 'thc', 'vaping', 'edibles'],
  ['stimulant', 'cocaine', 'meth', 'amphetamine', 'adderall', 'ritalin', 'caffeine', 'coffee', 'espresso', 'energy'],
  ['tobacco', 'smoking', 'smoke', 'cigarette', 'nicotine', 'vape'],
  ['adhd', 'focus', 'concentrate', 'concentration', 'attention', 'distracted', 'childhood', 'school', 'grades', 'procrastinate'],
  ['memory', 'forgetful', 'confusion', 'confused', 'disoriented', 'sundowning', 'dementia', 'delirium', 'fluctuating'],
  ['thyroid', 'heat', 'hot', 'warm', 'sweat', 'sweating', 'temperature', 'intolerance', 'diarrhea', 'bowel', 'neck', 'b12', 'numbness', 'tingling', 'balance', 'gait'],
  ['steroid', 'prednisone', 'corticosteroid', 'medication', 'meds', 'prescription', 'supplement', 'overthecounter', 'ssri', 'zoloft'],
  ['side', 'akathisia', 'restless', 'pacing', 'twitching', 'movements', 'tongue', 'jaw', 'stiff', 'rigidity', 'fever'],
  ['clozapine', 'infection', 'sore', 'throat', 'chills', 'wbc', 'anc', 'lithium', 'thirst', 'urination', 'slurred'],
  ['pregnancy', 'pregnant', 'postpartum', 'baby', 'birth', 'delivery', 'menstrual', 'period', 'cycle', 'pms', 'pmdd'],
  ['restrict', 'fasting', 'calories', 'starving', 'binge', 'bingeing', 'purge', 'laxatives', 'vomiting', 'weight'],
  ['snoring', 'apnea', 'gasping', 'morning', 'headache', 'daytime', 'sleepiness'],
  ['family', 'genetics', 'relative', 'mother', 'father', 'parents', 'sibling', 'aunt', 'uncle', 'inherited'],
  ['work', 'job', 'school', 'function', 'functioning', 'performance', 'missed', 'relationships'],
];

export function normalizeRawWords(text: string): string[] {
  const cleaned = text.toLowerCase().replace(/['’]/g, '');
  return cleaned.split(/[^a-z0-9]+/).filter((w) => w.length > 0);
}

export function stemToken(token: string): string {
  const w = token.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (w.length < 4) return w;
  if (w.length >= 6 && w.endsWith('ies')) {
    return `${w.slice(0, -3)}y`;
  }
  if (w.length >= 6 && w.endsWith('ing')) {
    return w.slice(0, -3);
  }
  if (w.length >= 5 && w.endsWith('ness')) {
    return w.slice(0, -4);
  }
  if (w.length >= 6 && w.endsWith('ment')) {
    return w.slice(0, -4);
  }
  if (w.length >= 5 && w.endsWith('ed')) {
    return w.slice(0, -2);
  }
  if (w.length >= 5 && w.endsWith('ly')) {
    return w.slice(0, -2);
  }
  if (w.length >= 5 && w.endsWith('es')) {
    return w.slice(0, -2);
  }
  if (w.length >= 4 && w.endsWith('s') && !w.endsWith('ss')) {
    return w.slice(0, -1);
  }
  return w;
}

export function tokenizeClinicalText(text: string): string[] {
  const words = normalizeRawWords(text);
  if (words.length === 0) return [];
  const filtered = words.filter((w) => !STOP_WORDS.has(w));
  const chosen = filtered.length > 0 ? filtered : words;
  return Array.from(new Set(chosen.map(stemToken).filter((t) => t.length > 0)));
}

const SYNONYM_INDEX: Map<string, number[]> = (() => {
  const map = new Map<string, number[]>();
  CLINICAL_SYNONYM_GROUPS.forEach((group, groupIdx) => {
    for (const term of group) {
      const stemmed = stemToken(term);
      if (!stemmed) continue;
      const existing = map.get(stemmed) ?? [];
      if (!existing.includes(groupIdx)) {
        existing.push(groupIdx);
        map.set(stemmed, existing);
      }
    }
  });
  return map;
})();

export function getSynonymGroupIds(stemmedToken: string): number[] {
  return SYNONYM_INDEX.get(stemmedToken) ?? [];
}
