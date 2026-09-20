# MediLens AI

> **⚠️ IMPORTANT DISCLAIMER:** This is an **academic machine-learning college project**. MediLens AI is **NOT a medical diagnosis tool**. All predictions are educational, model-based statistical matches only and are **not a substitute for a qualified healthcare professional**. Always consult a licensed physician for health concerns.

---

## Project Overview

**MediLens AI** is a full-stack educational web application demonstrating:

- **Supervised Multiclass Classification** (Logistic Regression with Softmax) trained on 4,920 records across 41 disease classes  
- **Explainable AI (XAI)** — every prediction surfaces which symptom features drove the result  
- **Privacy-First Architecture** — zero server-side health data storage, localStorage only  
- **Emergency Safety Guardrails** — rule-based red-flag engine for critical symptom combinations  
- **Serverless TypeScript Inference** — model runs in Next.js with zero Python dependency at runtime  

Built as a **final-year engineering capstone project**, deployable on Vercel or Netlify with zero additional configuration.

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ (tested with v24.18.0)
- Python 3.9+ with `numpy`, `scipy`, `pandas` (for training only)

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd "MediLens Ai"
npm install
```

### 2. Train the Model (One-time, Required)

```bash
# Step A: Preprocess raw dataset
python scripts/prepare_dataset.py

# Step B: Train Logistic Regression and export model.json
npm run train
# (equivalent to: python scripts/train_model.py)

# Step C (optional): Verify model artifact
python scripts/evaluate_model.py
```

This generates `model/model.json` — the portable model artifact that Next.js loads at runtime.

### 3. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

---

## Available npm Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `next dev` | Start local dev server on port 3000 |
| `npm run build` | `next build` | Build production bundle |
| `npm start` | `next start` | Start production server |
| `npm run lint` | `next lint` | Run ESLint across all source files |
| `npm run type-check` | `tsc --noEmit` | TypeScript type validation |
| `npm test` | `jest` | Run all unit and integration tests |
| `npm run train` | `python scripts/train_model.py` | Train model and export model.json |

---

## Project Structure

```
MediLens Ai/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Landing page
│   ├── predict/page.tsx        # 4-step symptom wizard
│   ├── results/page.tsx        # Prediction results dashboard
│   ├── history/page.tsx        # localStorage history viewer
│   ├── diseases/page.tsx       # 41-disease knowledge base
│   ├── model/page.tsx          # Model Lab / metrics dashboard
│   ├── how-it-works/page.tsx   # Algorithm explanation
│   ├── about/page.tsx          # Project description & ethics
│   ├── privacy/page.tsx        # Privacy architecture
│   └── api/
│       ├── predict/route.ts    # POST: run inference
│       ├── model-info/route.ts # GET: model metadata
│       └── health/route.ts     # GET: health check
├── components/                 # Reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Disclaimer.tsx
│   ├── EmergencyAlert.tsx
│   ├── SymptomSearch.tsx       # Categorized symptom selector
│   ├── SymptomChips.tsx        # Selected symptom tags
│   ├── PredictionCard.tsx      # Result card with XAI explanation
│   ├── ResultChart.tsx         # Recharts horizontal bar chart
│   ├── ComparisonTable.tsx     # Top-3 side-by-side table
│   ├── ModelMetrics.tsx        # Accuracy/F1 dashboard
│   ├── HistoryList.tsx         # localStorage history UI
│   └── PdfReportButton.tsx     # jsPDF client-side PDF export
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── utils.ts                # Utilities (cn, formatDate, etc.)
│   ├── model/
│   │   ├── model-loader.ts     # Server-side model.json loader (cached)
│   │   └── predict.ts          # TypeScript Logistic Regression inference
│   ├── safety/
│   │   └── emergencyRules.ts   # Rule-based emergency detection
│   ├── storage/
│   │   └── history.ts          # localStorage prediction history
│   ├── symptoms/
│   │   ├── normalize.ts        # Fuzzy symptom normalization
│   │   └── aliases.ts          # Clinical synonym mapping
│   ├── data/
│   │   └── diseaseInfo.ts      # 41 disease info lookup
│   └── validation/
│       └── schemas.ts          # Zod API validation schemas
├── scripts/
│   ├── prepare_dataset.py      # Dataset cleaning & vocabulary export
│   ├── train_model.py          # Model training & JSON export
│   └── evaluate_model.py       # Model verification
├── data/
│   ├── raw/training_data.csv   # Source: Disease-Symptom Dataset
│   └── processed/              # Cleaned dataset & vocabulary
├── model/
│   └── model.json              # Trained model artifact (generated)
├── tests/
│   ├── unit/                   # normalize, aliases, inference, storage, emergency
│   └── integration/            # API schema validation
└── docs/                       # Academic documentation
```

---

## Machine Learning Details

### Dataset
- **Source**: Disease-Symptom Prediction Dataset (public academic corpus)  
- **Records**: 4,920 total (304 unique symptom configurations, 41 diseases × 120 patterns)  
- **Features**: 132 binary symptom indicators  
- **Target**: 41 multi-class disease labels  

### Algorithm
**Multiclass Logistic Regression (Softmax)** trained with L-BFGS-B optimization and L2 regularization.

The model computes a disease score distribution across all 41 classes:

```
logit(disease k) = b_k + Σ W_{k,j} × x_j
P(disease = k) = exp(logit_k) / Σ exp(logit_m)  ← Softmax
```

### Exported Artifact
`model/model.json` contains:
```json
{
  "modelType": "Multiclass Logistic Regression (Softmax)",
  "modelVersion": "1.0.0",
  "classes": [ "41 disease names..." ],
  "featureNames": [ "132 symptom names..." ],
  "coefficients": [[ 41 × 132 weight matrix ]],
  "intercepts": [ 41 bias terms ],
  "trainingMetadata": { ... },
  "metrics": { "accuracy": 1.0, "macroF1": 1.0, ... }
}
```

TypeScript inference loads and uses this with zero Python or scikit-learn runtime dependency.

---

## Emergency Safety System

The application checks **6 critical emergency rule patterns** before displaying predictions:

| Rule | Trigger |
|------|---------|
| Cardiac | chest pain + breathlessness |
| Stroke signs | facial drooping + arm weakness |
| Anaphylaxis | swelling of lips + breathlessness |
| Unconscious | loss of consciousness (any) |
| Haemoptysis | blood in sputum + chest pain |
| Febrile seizure | high fever + seizures / stiff neck |

🇮🇳 **India Emergency Number: 112**

---

## Privacy Architecture

- ✅ **No backend database** — No PostgreSQL, MongoDB, or Firebase
- ✅ **No PII collected** — No names, emails, or IP tracking
- ✅ **localStorage only** — History stored in browser, never transmitted
- ✅ **No commercial trackers** — No Meta Pixel, Google Analytics, or ad networks
- ✅ **Zero-knowledge API** — Symptom payloads not logged to application logs

---

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```
Ensure `model/model.json` is committed to Git (it's ~187KB, within Vercel limits).

### Netlify
```bash
npm run build
# Deploy the .next folder via Netlify UI or CLI
```

---

## Running Tests

```bash
npm test
# 7 test suites, 27 tests — all pass
```

Test coverage:
- `normalize.test.ts` — Symptom normalization & fuzzy matching
- `aliases.test.ts` — Clinical synonym alias extraction  
- `featureVector.test.ts` — Binary feature vector construction
- `inference.test.ts` — Model prediction & softmax ordering
- `emergency.test.ts` — Emergency rule engine triggers
- `storage.test.ts` — localStorage CRUD & corruption recovery
- `validation.test.ts` — Zod API schema validation

---

## Academic References

- **WHO**: Ethics and Governance of AI for Health (2021)
- **Govt of India**: ERSS-112 National Emergency Response System
- **MoHFW**: eSanjeevani National Telemedicine Service
- **Dataset**: Disease-Symptom Description Dataset (Columbia University / NYP / Kaggle)
- **Mayo Clinic**: Symptom definitions reference
- **NHS**: Emergency red-flag clinical pathway guidance

---

## License

This project is built for academic/educational purposes only. The training dataset is publicly available under its original academic research license. See `DATASET_LICENSE_NOTES.md` for details.

---

**MediLens AI** • Academic ML Project • Built with Next.js 14, TypeScript, Python, NumPy, SciPy

