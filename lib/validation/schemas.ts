/**
 * Zod validation schemas for MediLens AI API routes.
 */

import { z } from 'zod';

export const PredictRequestSchema = z.object({
  symptoms: z
    .array(z.string().min(1).max(200))
    .min(1, 'At least one symptom is required.')
    .max(50, 'Maximum 50 symptoms allowed.'),
  freeText: z.string().max(2000).optional(),
});

export type PredictRequestInput = z.infer<typeof PredictRequestSchema>;

export const SymptomSearchSchema = z.object({
  query: z.string().min(1).max(200),
  limit: z.number().int().min(1).max(50).optional().default(10),
});

export type SymptomSearchInput = z.infer<typeof SymptomSearchSchema>;
