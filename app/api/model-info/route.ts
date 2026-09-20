import { NextResponse } from 'next/server';
import { loadModel } from '@/lib/model/model-loader';

export async function GET(): Promise<NextResponse> {
  try {
    const model = await loadModel();

    return NextResponse.json({
      success: true,
      modelType: model.modelType,
      modelVersion: model.modelVersion,
      numClasses: model.classes.length,
      numFeatures: model.featureNames.length,
      classes: model.classes,
      featureNames: model.featureNames,
      trainingMetadata: model.trainingMetadata,
      metrics: model.metrics,
      generatedAt: model.generatedAt,
      randomSeed: model.randomSeed,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: `Model info unavailable: ${msg}` },
      { status: 503 }
    );
  }
}

