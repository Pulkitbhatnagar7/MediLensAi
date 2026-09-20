import { PredictRequestSchema } from '@/lib/validation/schemas';

describe('Predict Request Zod Validation', () => {
  test('validates valid symptom request', () => {
    const valid = { symptoms: ['fever', 'headache'] };
    const parsed = PredictRequestSchema.safeParse(valid);
    expect(parsed.success).toBe(true);
  });

  test('validates valid symptom request with freeText', () => {
    const valid = { symptoms: ['cough'], freeText: 'I have a sore throat as well' };
    const parsed = PredictRequestSchema.safeParse(valid);
    expect(parsed.success).toBe(true);
  });

  test('rejects empty symptoms array', () => {
    const invalid = { symptoms: [] };
    const parsed = PredictRequestSchema.safeParse(invalid);
    expect(parsed.success).toBe(false);
  });

  test('rejects symptoms exceeding max length 50', () => {
    const tooMany = Array.from({ length: 55 }, (_, i) => `symptom_${i}`);
    const parsed = PredictRequestSchema.safeParse({ symptoms: tooMany });
    expect(parsed.success).toBe(false);
  });
});

