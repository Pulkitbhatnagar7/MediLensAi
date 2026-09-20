import { checkEmergencyRules, EMERGENCY_RULES } from '@/lib/safety/emergencyRules';

describe('Emergency Rules Engine', () => {
  test('has configured emergency rules', () => {
    expect(EMERGENCY_RULES.length).toBeGreaterThan(0);
  });

  test('triggers critical emergency warning for chest pain + breathlessness', () => {
    const symptoms = ['chest pain', 'breathlessness'];
    const result = checkEmergencyRules(symptoms);

    expect(result.triggered).toBe(true);
    expect(result.warningMessages.length).toBeGreaterThan(0);
    expect(result.warningMessages[0]).toContain('Chest pain');
  });

  test('triggers emergency for stroke-like symptoms', () => {
    const symptoms = ['facial drooping', 'arm weakness'];
    const result = checkEmergencyRules(symptoms);

    expect(result.triggered).toBe(true);
    expect(result.triggeredRules.some((r) => r.id === 'stroke_signs')).toBe(true);
  });

  test('does NOT trigger emergency for benign everyday symptoms', () => {
    const symptoms = ['continuous sneezing', 'headache', 'mild fever'];
    const result = checkEmergencyRules(symptoms);

    expect(result.triggered).toBe(false);
    expect(result.warningMessages).toHaveLength(0);
  });
});

