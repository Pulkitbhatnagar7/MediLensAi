import { normalizeSymptom, normalizeSymptoms, bigramSimilarity, findClosestSymptom } from '@/lib/symptoms/normalize';

describe('Symptom Normalization', () => {
  test('normalizes single symptom with underscores and irregular whitespace', () => {
    expect(normalizeSymptom('  High_Fever   ')).toBe('high fever');
    expect(normalizeSymptom('skin__rash')).toBe('skin rash');
    expect(normalizeSymptom('CHEST_PAIN')).toBe('chest pain');
  });

  test('normalizes symptom array', () => {
    const input = ['Joint_Pain', ' Headache ', 'cough__'];
    expect(normalizeSymptoms(input)).toEqual(['joint pain', 'headache', 'cough']);
  });

  test('bigramSimilarity returns 1.0 for identical strings', () => {
    expect(bigramSimilarity('headache', 'headache')).toBe(1.0);
  });

  test('bigramSimilarity returns 0.0 for completely different strings', () => {
    expect(bigramSimilarity('abc', 'xyz')).toBe(0.0);
  });

  test('findClosestSymptom accurately finds close match above threshold', () => {
    const vocab = ['headache', 'high fever', 'cough', 'joint pain'];
    expect(findClosestSymptom('headach', vocab, 0.6)).toBe('headache');
    expect(findClosestSymptom('fever', vocab, 0.5)).toBe('high fever');
    expect(findClosestSymptom('completely unrelated term', vocab, 0.8)).toBeNull();
  });
});

