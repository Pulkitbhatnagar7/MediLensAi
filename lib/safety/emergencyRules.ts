/**
 * Emergency warning rule engine for MediLens AI.
 *
 * This runs BEFORE ordinary prediction results are displayed.
 * It uses conservative rule-based pattern matching to detect
 * symptom combinations potentially associated with serious conditions.
 *
 * IMPORTANT: This tool does NOT diagnose emergencies.
 * It flags combinations that commonly require urgent evaluation.
 */

import { EmergencyRule } from '@/lib/types';
import { normalizeSymptom } from '@/lib/symptoms/normalize';

// Emergency rules: each rule fires if ANY trigger group matches
// trigger groups are arrays of symptoms that together are concerning
export const EMERGENCY_RULES: EmergencyRule[] = [
  {
    id: 'chest_breathing',
    name: 'Chest and Breathing Symptoms',
    description: 'Chest pain with difficulty breathing',
    triggerSymptoms: [
      ['chest pain', 'breathlessness'],
      ['chest pain', 'difficulty breathing'],
      ['chest discomfort', 'breathlessness'],
    ],
    warningMessage:
      'Chest pain combined with breathing difficulty can be associated with serious heart or lung conditions. Do not rely on this tool. Seek urgent medical attention.',
    severity: 'critical',
  },
  {
    id: 'stroke_signs',
    name: 'Possible Stroke Signs',
    description: 'Sudden neurological symptoms',
    triggerSymptoms: [
      ['sudden weakness', 'slurred speech'],
      ['facial drooping', 'arm weakness'],
      ['facial palsy', 'weakness'],
      ['loss of balance', 'sudden weakness'],
    ],
    warningMessage:
      'Sudden one-sided weakness, facial drooping, or speech difficulties can be associated with stroke. This requires immediate emergency care. Do not wait.',
    severity: 'critical',
  },
  {
    id: 'severe_allergic',
    name: 'Severe Allergic Reaction Signs',
    description: 'Signs of potential anaphylaxis',
    triggerSymptoms: [
      ['swelling of lips', 'breathlessness'],
      ['throat swelling', 'breathlessness'],
      ['skin rash', 'breathlessness', 'swelling'],
    ],
    warningMessage:
      'Swelling of the lips, throat, or face combined with breathing difficulty can indicate a severe allergic reaction (anaphylaxis). This is a medical emergency.',
    severity: 'critical',
  },
  {
    id: 'unconscious',
    name: 'Loss of Consciousness',
    description: 'Unconsciousness or sudden severe confusion',
    triggerSymptoms: [
      ['unconscious'],
      ['loss of consciousness'],
      ['altered sensorium', 'high fever'],
      ['seizures', 'unconscious'],
    ],
    warningMessage:
      'Loss of consciousness or sudden severe confusion requires immediate emergency medical evaluation. Call 112 now.',
    severity: 'critical',
  },
  {
    id: 'blood_cough_breathing',
    name: 'Coughing Blood with Breathing Difficulty',
    description: 'Haemoptysis with respiratory distress',
    triggerSymptoms: [
      ['blood in sputum', 'breathlessness'],
      ['coughing blood', 'chest pain'],
    ],
    warningMessage:
      'Coughing blood combined with breathing difficulty or chest pain can indicate a serious respiratory or cardiovascular condition.',
    severity: 'high',
  },
  {
    id: 'high_fever_convulsion',
    name: 'High Fever with Seizures',
    description: 'Febrile convulsion or CNS involvement',
    triggerSymptoms: [
      ['high fever', 'seizures'],
      ['high fever', 'stiff neck', 'headache'],
    ],
    warningMessage:
      'High fever combined with seizures or neck stiffness and headache can be associated with serious infections such as meningitis. Seek urgent medical care.',
    severity: 'critical',
  },
];

/**
 * Check if selected symptoms trigger any emergency rule.
 * Returns triggered rules and consolidated warning messages.
 */
export function checkEmergencyRules(selectedSymptoms: string[]): {
  triggered: boolean;
  triggeredRules: EmergencyRule[];
  warningMessages: string[];
} {
  const normalizedSelected = new Set(
    selectedSymptoms.map((s) => normalizeSymptom(s))
  );

  const triggeredRules: EmergencyRule[] = [];

  for (const rule of EMERGENCY_RULES) {
    let ruleTriggered = false;
    for (const group of rule.triggerSymptoms) {
      // All symptoms in this group must be present
      const groupNormalized = group.map(normalizeSymptom);
      const allPresent = groupNormalized.every((gs) => {
        // Check for partial match too
        for (const selected of Array.from(normalizedSelected)) {
          if (selected.includes(gs) || gs.includes(selected)) return true;
        }
        return false;
      });
      if (allPresent) {
        ruleTriggered = true;
        break;
      }
    }
    if (ruleTriggered) {
      triggeredRules.push(rule);
    }
  }

  const warningMessages = triggeredRules.map((r) => r.warningMessage);

  return {
    triggered: triggeredRules.length > 0,
    triggeredRules,
    warningMessages,
  };
}
