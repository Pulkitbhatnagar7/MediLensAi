// Core types for MediLens AI

export interface Symptom {
  id: string;
  label: string;
  normalized: string;
  aliases: string[];
  category: SymptomCategory;
}

export type SymptomCategory =
  | 'General'
  | 'Respiratory'
  | 'Digestive'
  | 'Neurological'
  | 'Skin'
  | 'Musculoskeletal'
  | 'Urinary'
  | 'Cardiovascular'
  | 'Other';

export interface DiseaseMatch {
  disease: string;
  score: number; // softmax score 0-1
  matchedSymptoms: string[];
  importantSymptoms: string[]; // top contributing symptoms by coefficient
  notSelectedImportant: string[]; // important symptoms for this disease not selected
}

export interface PredictionResult {
  predictionId: string;
  modelVersion: string;
  timestamp: string;
  topMatches: DiseaseMatch[];
  selectedSymptoms: string[];
  unknownSymptoms: string[];
  emergencyWarning: boolean;
  warningMessages: string[];
  allScores: Record<string, number>;
}

export interface ModelInfo {
  modelType: string;
  modelVersion: string;
  classes: string[];
  featureNames: string[];
  numClasses: number;
  numFeatures: number;
  trainingMetadata: TrainingMetadata;
  metrics: ModelMetrics;
  generatedAt: string;
  randomSeed: number;
}

export interface TrainingMetadata {
  datasetName: string;
  datasetRecords: number;
  datasetUniqueRecords: number;
  trainSize: number;
  testSize: number;
  trainSplit: number;
  testSplit: number;
  randomSeed: number;
  numSymptoms: number;
  numClasses: number;
  preprocessingNotes: string[];
}

export interface ModelMetrics {
  accuracy: number;
  macroPrecision: number;
  macroRecall: number;
  macroF1: number;
  weightedF1: number;
  perClassF1: Record<string, number>;
  confusionMatrix?: number[][];
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  selectedSymptoms: string[];
  topMatches: DiseaseMatch[];
  modelVersion: string;
  emergencyWarning: boolean;
}

export interface EmergencyRule {
  id: string;
  name: string;
  description: string;
  triggerSymptoms: string[][];
  warningMessage: string;
  severity: 'critical' | 'high';
}

export interface PredictRequest {
  symptoms: string[];
  freeText?: string;
}

export interface PredictResponse {
  success: boolean;
  predictionId: string;
  modelVersion: string;
  topMatches: DiseaseMatch[];
  selectedSymptoms: string[];
  unknownSymptoms: string[];
  emergencyWarning: boolean;
  warningMessages: string[];
  allScores: Record<string, number>;
  error?: string;
}

export interface ModelData {
  modelType: string;
  modelVersion: string;
  classes: string[];
  featureNames: string[];
  coefficients: number[][];
  intercepts: number[];
  trainingMetadata: TrainingMetadata;
  metrics: ModelMetrics;
  generatedAt: string;
  randomSeed: number;
}

export interface DemoScenario {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
}
