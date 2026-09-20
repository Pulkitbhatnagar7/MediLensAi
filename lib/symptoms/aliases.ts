/**
 * Alias mapping for natural-language symptom extraction.
 * Maps colloquial phrases, alternate spellings, and synonyms to canonical symptom names.
 *
 * These are conservative mappings — only reasonably confident matches are included.
 */

export const SYMPTOM_ALIASES: Record<string, string> = {
  // Fever / Temperature
  'high temperature': 'high fever',
  'high temp': 'high fever',
  'running a fever': 'high fever',
  'running a temperature': 'high fever',
  'pyrexia': 'high fever',
  'feverish': 'mild fever',
  'low grade fever': 'mild fever',
  'slight fever': 'mild fever',

  // Pain
  'body ache': 'muscle pain',
  'body aches': 'muscle pain',
  'body pain': 'muscle pain',
  'aching': 'muscle pain',
  'myalgia': 'muscle pain',
  'joint ache': 'joint pain',
  'joint aches': 'joint pain',
  'arthralgia': 'joint pain',
  'headache': 'headache',
  'head pain': 'headache',
  'migraine': 'headache',
  'back ache': 'back pain',
  'backache': 'back pain',
  'stomach ache': 'stomach pain',
  'stomach cramps': 'stomach pain',
  'abdominal cramps': 'abdominal pain',
  'tummy ache': 'stomach pain',
  'belly pain': 'abdominal pain',
  'belly ache': 'stomach pain',
  'chest discomfort': 'chest pain',
  'chest tightness': 'chest pain',
  'chest pressure': 'chest pain',
  'sore throat': 'throat irritation',
  'scratchy throat': 'throat irritation',

  // Breathing
  'breathlessness': 'breathlessness',
  'shortness of breath': 'breathlessness',
  'difficulty breathing': 'breathlessness',
  'trouble breathing': 'breathlessness',
  'hard to breathe': 'breathlessness',
  'can not breathe': 'breathlessness',
  'cannot breathe': 'breathlessness',
  'wheezing': 'breathlessness',
  'laboured breathing': 'breathlessness',

  // GI
  'throwing up': 'vomiting',
  'being sick': 'vomiting',
  'puking': 'vomiting',
  'retching': 'vomiting',
  'nauseous': 'nausea',
  'feeling sick': 'nausea',
  'queasy': 'nausea',
  'loose stools': 'diarrhoea',
  'loose motions': 'diarrhoea',
  'runny stools': 'diarrhoea',
  'watery stool': 'diarrhoea',
  'diarrhea': 'diarrhoea',
  'constipated': 'constipation',
  'heartburn': 'acidity',
  'acid reflux': 'acidity',
  'indigestion': 'indigestion',
  'bloating': 'abdominal bloating',
  'bloated': 'abdominal bloating',
  'gas': 'acidity',
  'belching': 'acidity',
  'burping': 'acidity',

  // Neurological
  'dizzy': 'dizziness',
  'light headed': 'dizziness',
  'lightheaded': 'dizziness',
  'vertigo': 'dizziness',
  'spinning': 'dizziness',
  'confusion': 'altered sensorium',
  'confused': 'altered sensorium',
  'disoriented': 'altered sensorium',
  'seizure': 'seizures',
  'fit': 'seizures',
  'convulsion': 'seizures',
  'convulsions': 'seizures',
  'fainting': 'unconscious',
  'passed out': 'unconscious',
  'blacked out': 'unconscious',
  'loss of consciousness': 'unconscious',
  'numbness': 'numbness',
  'tingling': 'tingling',
  'pins and needles': 'tingling',

  // Skin
  'itching': 'itching',
  'itchy': 'itching',
  'itch': 'itching',
  'rash': 'skin rash',
  'hives': 'skin rash',
  'spots': 'skin rash',
  'swelling': 'swelling',
  'swollen': 'swelling',
  'puffy': 'swelling',
  'yellowing of skin': 'yellowing of skin',
  'yellow skin': 'yellowing of skin',
  'jaundice': 'yellowing of skin',
  'pale skin': 'pallor',
  'paleness': 'pallor',

  // Fatigue
  'fatigue': 'fatigue',
  'tired': 'fatigue',
  'tiredness': 'fatigue',
  'exhausted': 'fatigue',
  'exhaustion': 'fatigue',
  'weakness': 'weakness',
  'weak': 'weakness',
  'no energy': 'fatigue',
  'lethargy': 'fatigue',
  'lethargic': 'fatigue',

  // ENT
  'runny nose': 'runny nose',
  'stuffy nose': 'congestion',
  'blocked nose': 'congestion',
  'nasal congestion': 'congestion',
  'sneezing': 'continuous sneezing',
  'cough': 'cough',
  'coughing': 'cough',
  'dry cough': 'cough',
  'wet cough': 'cough',
  'productive cough': 'cough',
  'coughing blood': 'blood in sputum',
  'blood in cough': 'blood in sputum',
  'haemoptysis': 'blood in sputum',

  // Eyes
  'red eyes': 'redness of eyes',
  'watery eyes': 'watering from eyes',
  'watery eyes2': 'watering from eyes',
  'eye pain': 'pain behind the eyes',

  // Weight / appetite
  'weight loss': 'weight loss',
  'losing weight': 'weight loss',
  'lost weight': 'weight loss',
  'no appetite': 'loss of appetite',
  'not hungry': 'loss of appetite',
  'loss of appetite': 'loss of appetite',

  // Urinary
  'burning urination': 'burning micturition',
  'pain urinating': 'burning micturition',
  'painful urination': 'burning micturition',
  'frequent urination': 'polyuria',
  'urinating often': 'polyuria',
  'urinating a lot': 'polyuria',
  'dark urine': 'dark urine',
  'blood in urine': 'haematuria',

  // General
  'sweating': 'sweating',
  'chills': 'chills',
  'shivering': 'shivering',
  'stiff neck': 'stiff neck',
  'neck stiffness': 'stiff neck',
};

/**
 * Extract symptoms from free text using the alias map.
 * Returns an array of canonical symptom names found in the text.
 */
export function extractSymptomsFromText(
  text: string,
  knownSymptoms: string[]
): { detected: string[]; unmatched: string[] } {
  const lowerText = text
    .toLowerCase()
    .replace(/[,;.!?()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const detected = new Set<string>();

  // Step 1: Try alias matching (multi-word phrases first)
  const aliasEntries = Object.entries(SYMPTOM_ALIASES).sort(
    (a, b) => b[0].length - a[0].length // longer phrases first
  );

  for (const [phrase, canonical] of aliasEntries) {
    if (lowerText.includes(phrase)) {
      // Check if canonical is in known symptoms (exact or close)
      const normalized = canonical.toLowerCase();
      const matched = knownSymptoms.find(
        (s) =>
          s.toLowerCase() === normalized ||
          s.toLowerCase().includes(normalized) ||
          normalized.includes(s.toLowerCase())
      );
      if (matched) {
        detected.add(matched);
      } else {
        detected.add(canonical);
      }
    }
  }

  // Step 2: Direct match against known symptoms
  for (const symptom of knownSymptoms) {
    const lower = symptom.toLowerCase().replace(/_/g, ' ');
    if (lowerText.includes(lower) && !detected.has(symptom)) {
      detected.add(symptom);
    }
  }

  return {
    detected: Array.from(detected),
    unmatched: [],
  };
}
