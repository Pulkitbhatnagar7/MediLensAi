# MediLens AI — Viva Q&A Guide

A comprehensive question-and-answer guide for defending this machine learning project in a college viva voce examination. Answers are provided at the level expected from a final-year undergraduate or postgraduate student.

---

## SECTION 1: Project Overview

**Q1. What is MediLens AI and what problem does it solve?**

MediLens AI is an educational full-stack web application that demonstrates multiclass disease classification using supervised machine learning. It addresses the problem of health misinformation — when people search symptoms online they often encounter misleading or alarmist content. Our system provides a transparent, explainable, and disclaimer-rich alternative that classifies symptom patterns against 41 academic disease categories while prominently noting it is not a clinical tool.

**Q2. Why is it called an "educational" tool?**

Because it is trained on a synthetic academic dataset that does not reflect real clinical prevalence, demographic diversity, or comorbidity patterns. The model results are pattern-matching outputs based on a curated research corpus. Clinical diagnosis requires physical examination, laboratory assays, and professional judgment that no current ML system can replace.

**Q3. Who is the target audience?**

The target audience is students, educators, and researchers interested in understanding how machine learning models can be applied to structured health data. It is explicitly NOT designed for patients making actual health decisions.

---

## SECTION 2: Machine Learning

**Q4. What algorithm did you use and why?**

We used **Multiclass Logistic Regression with Softmax normalization** (also called Multinomial Logistic Regression). 

Reasons:
1. **Interpretability**: The weight coefficients W_{k,j} directly indicate how strongly symptom j contributes to disease class k — making predictions explainable.
2. **Simplicity**: It's a well-understood, well-studied algorithm that is straightforward to implement and defend.
3. **Portability**: Coefficients are just numbers — they can be serialized to JSON and used in any programming environment without runtime ML libraries.
4. **Appropriateness**: For a linearly separable 132-feature binary dataset with only 41 classes, Logistic Regression achieves perfect classification, matching or exceeding more complex models.

**Q5. Explain the Softmax function.**

Softmax converts a vector of raw logit scores into a probability distribution. For each class k:

```
P(Y = k | x) = exp(logit_k) / Σ_{m=1}^{K} exp(logit_m)
```

This ensures all probabilities are positive and sum to exactly 1.0. We subtract the maximum logit before exponentiating for numerical stability (preventing overflow).

**Q6. What is L2 regularization and why did you use it?**

L2 (Ridge) regularization adds a penalty term to the loss function proportional to the squared magnitude of weights: λ × Σ W²

This prevents overfitting by discouraging extreme coefficient values. We used C=1.0 (where C = 1/λ), which is the default moderate regularization strength. Stronger regularization would shrink weights toward zero; weaker regularization risks overfitting.

**Q7. How did you train the model without scikit-learn at runtime?**

Training used NumPy and SciPy's L-BFGS-B optimizer with analytically derived gradients of the cross-entropy loss. After training, we extracted the learned weight matrix W (shape: 41×132) and bias vector b (shape: 41) and serialized them to JSON. The TypeScript inference engine performs the identical matrix multiplication at runtime:

```typescript
logits = X @ W^T + b
probs = softmax(logits)
```

**Q8. Why did you get 100% accuracy?**

The training dataset has only 304 unique symptom configurations across 41 perfectly balanced classes (120 records per class). Because each disease class has a distinctive, non-overlapping symptom fingerprint in this curated academic corpus, the classes are linearly separable. This is a property of the synthetic dataset, not evidence that the model would perform well on real clinical data.

**Q9. What is the difference between Macro F1 and Weighted F1?**

- **Macro F1**: Average F1 score across all 41 classes, giving equal weight to each class regardless of sample count.
- **Weighted F1**: F1 average weighted by each class's support (number of samples). Since our dataset is perfectly balanced (120 per class), both metrics are identical in this case.

**Q10. How did you engineer the features?**

Each of the 132 symptoms from the dataset is represented as a binary feature: 1 if the symptom is present, 0 if absent. This creates a sparse binary vector x ∈ {0,1}^132 for each prediction. Feature engineering is minimal because the dataset is already structured with explicit binary symptom columns.

**Q11. What was your train/test split strategy?**

We used **stratified random sampling** with an 80%/20% split. Stratification ensures each of the 41 disease classes is proportionally represented in both the training (3,936 samples) and test (984 samples) sets. This is important because class-imbalanced splits could inflate performance metrics.

**Q12. How do you explain predictions to users?**

For each top-3 match, we compute **feature contributions**: for each selected symptom j, contribution = W_{k,j} × x_j. Symptoms with the highest positive contributions are displayed as the "Key Reasons" driving that disease's score. We also show important symptoms for that disease that the user has NOT selected, which helps users understand what additional evidence might confirm or rule out the match.

---

## SECTION 3: System Architecture

**Q13. Why did you choose Next.js?**

Next.js provides both a React frontend and serverless API route handlers in a single framework. This allows:
- Server-side model loading and inference (in API routes)
- Static pre-rendering for content pages (landing, about, how-it-works)
- Seamless deployment on Vercel with zero additional backend configuration
- TypeScript-first development with strict type checking

**Q14. Why is the model loaded server-side rather than client-side?**

The model.json file is ~187KB. Loading it server-side means:
1. The file is read from disk once per cold start and cached in memory across warm serverless function invocations.
2. Clients never need to download 187KB of ML weights — they only receive the lightweight prediction response.
3. Inference runs in a Node.js environment where `fs.readFileSync` is available, avoiding browser bundle size concerns.

**Q15. How is prediction history stored?**

Exclusively in the user's browser localStorage. When a prediction is completed, the result is serialized and saved under the key `medilens_prediction_history`. The API server never logs or stores symptom payloads. This design complies with privacy-by-design principles and avoids any Personal Health Information (PHI) handling obligations.

**Q16. How does the emergency detection system work?**

Before displaying statistical ML predictions, a deterministic rule engine checks the selected symptoms against 6 hardcoded critical patterns (e.g., "chest pain + breathlessness"). This uses substring matching to handle symptom variations. If any rule triggers, a high-visibility emergency alert is displayed prominently with the India emergency number 112. This safety layer is completely independent of the ML model — it never fails silently.

---

## SECTION 4: Dataset & Ethics

**Q17. Describe the training dataset.**

The dataset is a publicly available academic corpus originally associated with Columbia University / NYP Hospital research. It contains:
- 4,920 records (4,616 are exact duplicates — each disease appears 120 times with identical symptom patterns)
- 132 binary symptom columns + 1 prognosis (target) column
- 41 disease labels covering a range of conditions from Common Cold to Tuberculosis to Paralysis

**Q18. What are the limitations of this dataset?**

1. Only 304 unique symptom configurations — heavily synthetically constructed
2. No demographic features (age, sex, region)
3. No severity, duration, or temporal features
4. No comorbidity representation
5. Class distribution is artificially balanced (120 per class), unlike real epidemiology
6. Does not reflect geographic disease prevalence patterns (e.g., Malaria prevalence differs vastly by region)

**Q19. Is this GDPR-compliant or HIPAA-compliant?**

By design, MediLens AI does not collect, store, or transmit any Personal Health Information (PHI):
- No user accounts or registration
- No server-side databases or logging of health data
- No IP address correlation with symptom queries
- History is stored client-side in browser localStorage

This zero-data-collection architecture eliminates most GDPR/HIPAA health data obligations for an academic prototype. In a real clinical deployment, extensive additional compliance frameworks would be required.

**Q20. What ethical considerations guided your design?**

We followed principles from the WHO's Guidance on AI for Health (2021):
1. **Protecting human autonomy**: Predictions are framed as educational matches, not diagnoses
2. **Transparency**: Mathematical coefficients are exposed and explained
3. **Safety guardrails**: Emergency pattern detection runs before statistical predictions
4. **Accountability**: Dataset limitations and model constraints are openly documented
5. **Privacy**: No health data collected or retained server-side

---

## SECTION 5: Technical Deep-Dives

**Q21. How does the TypeScript inference engine work?**

```typescript
// 1. Build binary feature vector
const x = featureNames.map(f => selectedSymptoms.includes(f) ? 1 : 0);

// 2. Compute logits for all 41 classes
const logits = classes.map((_, k) =>
  intercepts[k] + featureNames.reduce((sum, _, j) => sum + coefficients[k][j] * x[j], 0)
);

// 3. Apply numerically stable softmax
const maxLogit = Math.max(...logits);
const exps = logits.map(l => Math.exp(l - maxLogit));
const sumExp = exps.reduce((a, b) => a + b, 0);
const probs = exps.map(e => e / sumExp);

// 4. Sort and return top-3 matches
```

**Q22. How does the fuzzy symptom matching work?**

Input symptoms are normalized (lowercase, trim, underscore → space) then compared against the 132-term vocabulary using:
1. Exact match (direct string equality after normalization)
2. Substring match (one string contains the other)
3. Character bigram similarity (Dice coefficient) — compares overlap of 2-character substrings between two strings

A conservative alias mapping (~100 entries) also maps common colloquial phrases ("body ache" → "muscle pain") and clinical terms ("myalgia" → "muscle pain") to canonical vocabulary terms.

**Q23. What is Bigram Similarity (Dice Coefficient)?**

```
Dice(A, B) = 2 × |bigrams(A) ∩ bigrams(B)| / (|bigrams(A)| + |bigrams(B)|)
```

For example, comparing "headach" to "headache":
- Bigrams of "headach": {he, ea, ad, da, ac, ch}
- Bigrams of "headache": {he, ea, ad, da, ac, ch, he}
- Intersection: 6
- Dice = 2 × 6 / (6 + 7) ≈ 0.92 → good match

**Q24. What is the role of Zod in this project?**

Zod is a TypeScript-first schema validation library. The `/api/predict` route handler uses Zod to validate incoming JSON request bodies before passing them to the ML model. This prevents:
- Empty symptom arrays from reaching the model
- Excessively large arrays (>50 symptoms) from causing performance issues
- Malformed input types from causing runtime errors

Zod's `.safeParse()` method returns a discriminated union — either `{ success: true, data }` or `{ success: false, error }` — making error handling clean and type-safe.

**Q25. How would you improve this system with more time/resources?**

1. **Better dataset**: Use real de-identified patient records or larger epidemiological datasets
2. **Feature engineering**: Include symptom severity scores, duration, and temporal patterns
3. **Model calibration**: Apply Platt scaling or isotonic regression so softmax scores reflect true probabilities
4. **More sophisticated model**: Gradient Boosted Trees or ensemble methods to handle non-linear symptom interactions
5. **Multi-label classification**: Allow multiple concurrent conditions (comorbidities)
6. **Retrieval-augmented information**: Link predictions to validated clinical knowledge bases (MedlinePlus, WHO ICD-11)
7. **A/B testing framework**: Measure user satisfaction and disclaimer comprehension rates

