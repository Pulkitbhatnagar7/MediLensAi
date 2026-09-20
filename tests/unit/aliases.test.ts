import { extractSymptomsFromText, SYMPTOM_ALIASES } from '@/lib/symptoms/aliases';

describe('Symptom Alias Mapping & Text Extraction', () => {
  test('contains core clinical aliases', () => {
    expect(SYMPTOM_ALIASES['high temperature']).toBe('high fever');
    expect(SYMPTOM_ALIASES['body ache']).toBe('muscle pain');
    expect(SYMPTOM_ALIASES['throwing up']).toBe('vomiting');
    expect(SYMPTOM_ALIASES['breathlessness']).toBe('breathlessness');
  });

  test('extracts multiple symptoms from natural language text', () => {
    const text = 'I am suffering from high temperature, body ache, and vomiting since yesterday.';
    const vocab = ['high fever', 'muscle pain', 'vomiting', 'cough'];
    const { detected } = extractSymptomsFromText(text, vocab);

    expect(detected).toContain('high fever');
    expect(detected).toContain('muscle pain');
    expect(detected).toContain('vomiting');
    expect(detected).not.toContain('cough');
  });

  test('handles empty or clean text with no known symptoms', () => {
    const { detected } = extractSymptomsFromText('I feel great today!', ['cough', 'fever']);
    expect(detected).toHaveLength(0);
  });
});

