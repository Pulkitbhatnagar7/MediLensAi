/**
 * TypeScript inference engine for MediLens AI Logistic Regression model.
 * Implements softmax multiclass classification without requiring Python or scikit-learn.
 *
 * The model is a trained Logistic Regression (OvR or multinomial) exported
 * from scikit-learn as a JSON artifact containing:
 * - coefficients: shape [n_classes, n_features]
 * - intercepts: shape [n_classes]
 * - classes: string[]
 * - featureNames: string[]
 */

import { ModelData, DiseaseMatch, PredictionResult } from '@/lib/types';
import { normalizeSymptom } from '@/lib/symptoms/normalize';
import { generateId } from '@/lib/utils';

/**
 * Compute softmax of a score array.
 * Returns a probability distribution summing to 1.
 */
function softmax(scores: number[]): number[] {
  const maxScore = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - maxScore)); // numerical stability
  const sumExp = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sumExp);
}

/**
 * Build a binary feature vector from selected symptoms.
 * Returns an array of 0s and 1s in the order of featureNames.
 */
export function buildFeatureVector(
  selectedSymptoms: string[],
  featureNames: string[]
): number[] {
  const normalizedSelected = new Set(
    selectedSymptoms.map((s) => normalizeSymptom(s))
  );
  return featureNames.map((feature) =>
    normalizedSelected.has(normalizeSymptom(feature)) ? 1 : 0
  );
}

/**
 * Compute raw logit scores for each class.
 * logit[i] = intercept[i] + sum(coefficient[i][j] * feature[j])
 */
function computeLogits(
  featureVector: number[],
  coefficients: number[][],
  intercepts: number[]
): number[] {
  return intercepts.map((intercept, classIdx) => {
    const coefs = coefficients[classIdx];
    let score = intercept;
    for (let j = 0; j < featureVector.length; j++) {
      score += coefs[j] * featureVector[j];
    }
    return score;
  });
}

/**
 * Get the top N contributing symptoms for a given class.
 * For Logistic Regression: symptoms with highest positive coefficient * feature_value.
 */
function getTopContributingSymptoms(
  featureVector: number[],
  coefficients: number[],
  featureNames: string[],
  topN = 5
): string[] {
  const contributions = featureNames
    .map((name, idx) => ({
      name,
      contribution: coefficients[idx] * featureVector[idx],
    }))
    .filter((c) => c.contribution > 0)
    .sort((a, b) => b.contribution - a.contribution)
    .slice(0, topN);

  return contributions.map((c) => c.name);
}

/**
 * Get important symptoms for a disease that are NOT currently selected.
 * These are the highest-coefficient symptoms for this class.
 */
function getNotSelectedImportant(
  featureVector: number[],
  coefficients: number[],
  featureNames: string[],
  topN = 4
): string[] {
  return featureNames
    .map((name, idx) => ({
      name,
      coefficient: coefficients[idx],
      selected: featureVector[idx] === 1,
    }))
    .filter((c) => !c.selected && c.coefficient > 0)
    .sort((a, b) => b.coefficient - a.coefficient)
    .slice(0, topN)
    .map((c) => c.name);
}

/**
 * Main prediction function.
 * Takes a model and selected symptoms, returns top-3 disease matches.
 */
export function predict(
  model: ModelData,
  selectedSymptoms: string[]
): Omit<PredictionResult, 'emergencyWarning' | 'warningMessages'> {
  // Identify unknown symptoms (not in vocabulary)
  const normalizedVocab = new Set(
    model.featureNames.map((f) => normalizeSymptom(f))
  );
  const unknownSymptoms = selectedSymptoms.filter(
    (s) => !normalizedVocab.has(normalizeSymptom(s))
  );
  const knownSymptoms = selectedSymptoms.filter(
    (s) => normalizedVocab.has(normalizeSymptom(s))
  );

  // Build feature vector
  const featureVector = buildFeatureVector(knownSymptoms, model.featureNames);

  // Compute logits
  const logits = computeLogits(featureVector, model.coefficients, model.intercepts);

  // Apply softmax to get relative scores
  const probabilities = softmax(logits);

  // Build all-scores map
  const allScores: Record<string, number> = {};
  model.classes.forEach((cls, idx) => {
    allScores[cls] = probabilities[idx];
  });

  // Sort classes by score descending
  const sorted = model.classes
    .map((cls, idx) => ({ cls, score: probabilities[idx], classIdx: idx }))
    .sort((a, b) => b.score - a.score);

  // Hoist featureNames reference before the .map() call
  const featureNames = model.featureNames;

  // Build top-3 matches
  const topMatches: DiseaseMatch[] = sorted.slice(0, 3).map(({ cls, score, classIdx }) => {
    const coefs = model.coefficients[classIdx];

    const matchedSymptoms = featureNames.filter(
      (_, idx) => featureVector[idx] === 1
    );

    const importantSymptoms = getTopContributingSymptoms(
      featureVector,
      coefs,
      featureNames
    );

    const notSelectedImportant = getNotSelectedImportant(
      featureVector,
      coefs,
      featureNames
    );

    return {
      disease: cls,
      score,
      matchedSymptoms: matchedSymptoms.slice(0, 8), // limit display
      importantSymptoms,
      notSelectedImportant,
    };
  });

  return {
    predictionId: generateId(),
    modelVersion: model.modelVersion,
    timestamp: new Date().toISOString(),
    topMatches,
    selectedSymptoms: knownSymptoms,
    unknownSymptoms,
    allScores,
  };
}
