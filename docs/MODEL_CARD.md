# MediLens AI — Model Card

## Model Overview

| Field | Value |
|-------|-------|
| **Model Name** | MediLens AI Symptom Classifier |
| **Model Type** | Multiclass Logistic Regression (Softmax) |
| **Version** | 1.0.0 |
| **Framework** | NumPy + SciPy (training); Pure TypeScript (inference) |
| **Task** | Multiclass Classification (41 disease classes) |
| **Purpose** | Educational / Academic Demonstration |

## ⚠️ Intended Use

This model is **strictly intended for academic and educational purposes**. It should **not** be used for:
- Clinical diagnosis or differential diagnosis
- Patient triage or treatment decisions
- Replacing any professional medical consultation
- Risk stratification or clinical decision support

## Training Data

- **Dataset**: Disease-Symptom Prediction Dataset (public academic corpus)
- **Total Records**: 4,920
- **Unique Configurations**: 304 (dataset contains 4,616 exact duplicates across 41 classes)
- **Features**: 132 binary symptom indicators
- **Classes**: 41 disease labels (120 records per class — perfectly balanced)
- **Split**: 80% train (3,936 samples) / 20% test (984 samples), stratified

## Model Architecture

The model uses **Multinomial Logistic Regression** (also known as Softmax Regression):

```
For each class k (k = 1..41):
  logit_k = b_k + Σ_{j=1}^{132} W_{k,j} × x_j

P(Y = k | x) = exp(logit_k) / Σ_{m=1}^{41} exp(logit_m)
```

Where:
- `W` is the learned weight matrix of shape [41, 132]
- `b` is the learned bias vector of shape [41]
- `x` is the binary symptom input vector of shape [132]
- `C = 1.0` (L2 regularization parameter)
- Optimization: L-BFGS-B (SciPy)

## Evaluation Metrics

Performance on held-out 20% stratified test split:

| Metric | Score |
|--------|-------|
| Accuracy | 100.00% |
| Macro Precision | 100.00% |
| Macro Recall | 100.00% |
| Macro F1 | 100.00% |
| Weighted F1 | 100.00% |

> **Note on 100% Accuracy**: The training dataset is highly synthetic with only 304 unique symptom profiles across 41 perfectly balanced classes. Each disease has a distinctive symptom fingerprint with minimal cross-class overlap, making this dataset trivially separable. This does **not** generalize to real clinical populations.

## Algorithm Selection Rationale

1. **Explainability**: Coefficient weights W_{k,j} provide direct feature importance — each symptom's contribution to each disease score is quantifiable and displayable to users.
2. **Portability**: Coefficients and intercepts can be serialized to compact JSON (~187KB) and executed in TypeScript without runtime Python, scikit-learn, or heavy ML frameworks.
3. **Mathematical Transparency**: The softmax formulation is well-understood, easy to audit, and straightforward to explain in a college viva examination.

## Limitations

1. **Dataset is synthetic/curated**: The training corpus was compiled for academic research and does not reflect real-world epidemiological distributions or patient demographics.
2. **Perfect class separation**: With only 304 unique symptom patterns and 41 perfectly balanced classes, the learned decision boundaries are not robust to real-world symptom noise, comorbidities, or atypical presentations.
3. **Binary symptom encoding**: Symptoms are binary (present/absent). Severity, duration, onset pattern, and contextual factors are not captured.
4. **No comorbidity modeling**: Patients with multiple conditions simultaneously are not represented in the training data.
5. **Fixed vocabulary**: Only the 132 symptoms in the training vocabulary are recognized. Free-text synonyms are handled by a conservative alias mapping layer.
6. **Softmax scores ≠ clinical probabilities**: The probability distribution across 41 classes is relative to the model's learned weight space, not calibrated to real-world disease prevalence.

## Ethical Considerations

- Model outputs are presented exclusively as "educational possible matches" with mandatory disclaimers.
- Emergency symptom combinations are flagged by a separate deterministic rule engine before statistical predictions are shown.
- No user health data is stored on servers. All prediction history is client-side localStorage only.
- Users are consistently directed to consult licensed healthcare professionals.

## Export Format

```json
{
  "modelType": "Multiclass Logistic Regression (Softmax)",
  "modelVersion": "1.0.0",
  "classes": ["<41 disease names>"],
  "featureNames": ["<132 symptom names>"],
  "coefficients": [["<41 x 132 weight matrix>"]],
  "intercepts": ["<41 bias terms>"],
  "trainingMetadata": { ... },
  "metrics": { ... },
  "generatedAt": "ISO-8601 timestamp"
}
```

The TypeScript inference engine replicates the exact softmax computation:
```typescript
logits = X @ W.T + b
probs  = softmax(logits)
```

