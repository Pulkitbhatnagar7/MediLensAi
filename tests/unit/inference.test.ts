import { predict } from '@/lib/model/predict';
import { ModelData } from '@/lib/types';
import * as fs from 'fs';
import * as path from 'path';

describe('Model Inference & Prediction Ordering', () => {
  let model: ModelData;

  beforeAll(() => {
    const modelPath = path.join(process.cwd(), 'model', 'model.json');
    const raw = fs.readFileSync(modelPath, 'utf-8');
    model = JSON.parse(raw);
  });

  test('loads model with valid coefficients, classes, and features', () => {
    expect(model.classes).toHaveLength(41);
    expect(model.featureNames).toHaveLength(132);
    expect(model.coefficients).toHaveLength(41);
    expect(model.intercepts).toHaveLength(41);
  });

  test('generates top 3 matches with descending scores', () => {
    const selected = ['continuous_sneezing', 'chills', 'fatigue', 'cough'];
    const result = predict(model, selected);

    expect(result.topMatches).toHaveLength(3);
    expect(result.topMatches[0].score).toBeGreaterThanOrEqual(result.topMatches[1].score);
    expect(result.topMatches[1].score).toBeGreaterThanOrEqual(result.topMatches[2].score);

    // Sum of all softmax probabilities should be approximately 1.0
    const totalScore = Object.values(result.allScores).reduce((a, b) => a + b, 0);
    expect(totalScore).toBeCloseTo(1.0, 4);
  });

  test('identifies top contributing symptoms and absent symptoms', () => {
    const selected = ['stomach_pain', 'acidity', 'ulcers_on_tongue', 'vomiting'];
    const result = predict(model, selected);

    const topMatch = result.topMatches[0];
    expect(topMatch.matchedSymptoms.length).toBeGreaterThan(0);
    expect(Array.isArray(topMatch.importantSymptoms)).toBe(true);
    expect(Array.isArray(topMatch.notSelectedImportant)).toBe(true);
  });

  test('handles unknown symptoms without crashing', () => {
    const selected = ['alien_symptom_xyz', 'cough'];
    const result = predict(model, selected);

    expect(result.unknownSymptoms).toContain('alien_symptom_xyz');
    expect(result.selectedSymptoms).toContain('cough');
    expect(result.topMatches).toHaveLength(3);
  });
});

