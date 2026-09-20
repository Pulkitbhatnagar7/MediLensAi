import { NextRequest, NextResponse } from 'next/server';
import { PredictRequestSchema } from '@/lib/validation/schemas';
import { loadModel } from '@/lib/model/model-loader';
import { predict } from '@/lib/model/predict';
import { checkEmergencyRules } from '@/lib/safety/emergencyRules';
import { extractSymptomsFromText } from '@/lib/symptoms/aliases';
import type { PredictResponse } from '@/lib/types';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON in request body.' },
        { status: 400 }
      );
    }

    const parsed = PredictRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid request body.' },
        { status: 400 }
      );
    }

    const { symptoms, freeText } = parsed.data;

    let model;
    try {
      model = await loadModel();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown model load error';
      return NextResponse.json(
        { success: false, error: `Model not available: ${msg}` },
        { status: 503 }
      );
    }

    // Extract additional symptoms from natural language if provided
    let allSymptoms = [...symptoms];
    if (freeText && freeText.trim().length > 0) {
      const { detected } = extractSymptomsFromText(freeText, model.featureNames);
      for (const s of detected) {
        if (!allSymptoms.some((x) => x.toLowerCase() === s.toLowerCase())) {
          allSymptoms.push(s);
        }
      }
    }

    // Run model inference (Logistic Regression + Softmax)
    const predictionBase = predict(model, allSymptoms);

    // Run emergency rules engine before presenting ordinary results
    const emergency = checkEmergencyRules(allSymptoms);

    const response: PredictResponse = {
      success: true,
      predictionId: predictionBase.predictionId,
      modelVersion: predictionBase.modelVersion,
      topMatches: predictionBase.topMatches,
      selectedSymptoms: predictionBase.selectedSymptoms,
      unknownSymptoms: predictionBase.unknownSymptoms,
      emergencyWarning: emergency.triggered,
      warningMessages: emergency.warningMessages,
      allScores: predictionBase.allScores,
    };

    return NextResponse.json(response);
  } catch (err) {
    console.error('[MediLens API Error]:', err instanceof Error ? err.message : err);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred during prediction. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    { message: 'Endpoint active. Please send a POST request with { symptoms: string[], freeText?: string }' },
    { status: 405 }
  );
}
