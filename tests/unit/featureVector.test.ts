import { buildFeatureVector } from '@/lib/model/predict';

describe('Feature Vector Construction', () => {
  const features = ['fever', 'cough', 'headache', 'fatigue', 'chest_pain'];

  test('constructs exact binary indicators for selected symptoms', () => {
    const selected = ['cough', 'fever'];
    const vec = buildFeatureVector(selected, features);

    expect(vec).toHaveLength(5);
    expect(vec[0]).toBe(1); // fever
    expect(vec[1]).toBe(1); // cough
    expect(vec[2]).toBe(0); // headache
    expect(vec[3]).toBe(0); // fatigue
    expect(vec[4]).toBe(0); // chest_pain
  });

  test('normalizes input symptoms during vector construction', () => {
    const selected = ['  CHEST_PAIN  ', 'Headache'];
    const vec = buildFeatureVector(selected, features);

    expect(vec[2]).toBe(1); // headache
    expect(vec[4]).toBe(1); // chest_pain
  });

  test('handles empty selection with all zeros', () => {
    const vec = buildFeatureVector([], features);
    expect(vec.every((v) => v === 0)).toBe(true);
  });
});

