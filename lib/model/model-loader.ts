/**
 * Model loader for MediLens AI.
 * Loads the trained Logistic Regression model from model/model.json.
 * The model is cached in memory after first load (serverless-friendly).
 */

import { ModelData } from '@/lib/types';
import * as fs from 'fs';
import * as path from 'path';

let cachedModel: ModelData | null = null;

export async function loadModel(): Promise<ModelData> {
  if (cachedModel) return cachedModel;

  const modelPath = path.join(process.cwd(), 'model', 'model.json');

  if (!fs.existsSync(modelPath)) {
    throw new Error(
      'Model file not found. Please run: npm run train\n' +
        'This generates model/model.json from the training dataset.'
    );
  }

  const raw = fs.readFileSync(modelPath, 'utf-8');
  const data = JSON.parse(raw) as ModelData;

  // Basic validation
  if (!data.coefficients || !data.classes || !data.featureNames || !data.intercepts) {
    throw new Error('Invalid model.json: missing required fields.');
  }
  if (data.coefficients.length !== data.classes.length) {
    throw new Error('Model integrity error: coefficients/classes mismatch.');
  }
  if (data.featureNames.length !== data.coefficients[0]?.length) {
    throw new Error('Model integrity error: feature names/coefficients mismatch.');
  }

  cachedModel = data;
  return data;
}

export function clearModelCache(): void {
  cachedModel = null;
}
