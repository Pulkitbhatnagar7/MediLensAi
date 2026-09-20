/**
 * Symptom normalization utilities for MediLens AI.
 * Used to normalize user input and free-text symptoms to canonical forms.
 */

/**
 * Normalize a single symptom string to a canonical form.
 * Lowercase, trim, normalize whitespace and underscores.
 */
export function normalizeSymptom(symptom: string): string {
  return symptom
    .toLowerCase()
    .trim()
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize an array of symptoms.
 */
export function normalizeSymptoms(symptoms: string[]): string[] {
  return symptoms.map(normalizeSymptom);
}

/**
 * Compute a simple fuzzy match score between two strings.
 * Returns 0.0 to 1.0 (1.0 = exact match).
 * Uses character bigram similarity (Dice coefficient).
 */
export function bigramSimilarity(a: string, b: string): number {
  if (a === b) return 1.0;
  if (a.length < 2 || b.length < 2) return 0.0;

  const getBigrams = (str: string): Set<string> => {
    const bigrams = new Set<string>();
    for (let i = 0; i < str.length - 1; i++) {
      bigrams.add(str.slice(i, i + 2));
    }
    return bigrams;
  };

  const bigramsA = getBigrams(a);
  const bigramsB = getBigrams(b);

  let intersection = 0;
  for (const bigram of Array.from(bigramsA)) {
    if (bigramsB.has(bigram)) intersection++;
  }

  return (2 * intersection) / (bigramsA.size + bigramsB.size);
}

/**
 * Find the closest matching symptom from a vocabulary list.
 * Returns null if similarity is below threshold.
 */
export function findClosestSymptom(
  input: string,
  vocabulary: string[],
  threshold = 0.5
): string | null {
  const normalized = normalizeSymptom(input);
  let bestMatch: string | null = null;
  let bestScore = threshold;

  for (const vocab of vocabulary) {
    const vocabNorm = normalizeSymptom(vocab);
    // Exact match
    if (normalized === vocabNorm) return vocab;

    // Substring match
    if (vocabNorm.includes(normalized) || normalized.includes(vocabNorm)) {
      const score = Math.min(normalized.length, vocabNorm.length) / Math.max(normalized.length, vocabNorm.length);
      if (score >= bestScore) {
        bestScore = score;
        bestMatch = vocab;
      }
      continue;
    }

    // Bigram similarity
    const score = bigramSimilarity(normalized, vocabNorm);
    if (score >= bestScore) {
      bestScore = score;
      bestMatch = vocab;
    }
  }

  return bestMatch;
}
