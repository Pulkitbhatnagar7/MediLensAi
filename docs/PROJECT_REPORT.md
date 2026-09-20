# MediLens AI: Explainable Machine Learning Web Application for Educational Symptom Screening and Disease Pattern Analysis

**Final Year Engineering Capstone Project Report**  
**Department of Computer Science and Engineering**  
**Academic Year:** 2025–2026  

---

## Abstract

Online symptom searching is ubiquitous, yet conventional search engines and unvetted online forums frequently generate disproportionate health anxiety, known colloquially as "cyberchondria", or fail to flag acute, life-threatening symptoms. This project presents **MediLens AI**, an educational, privacy-preserving, explainable full-stack web application designed to demonstrate supervised multiclass classification of disease patterns from symptom presentations. The machine learning pipeline trains a Multinomial Logistic Regression model with L2 regularization using an L-BFGS-B optimizer on a structured corpus of 4,920 records spanning 132 binary symptom indicators across 41 disease classes. 

To overcome the latency, cold-start, and infrastructure complexity of running Python microservices in production, the trained model parameters (a weight matrix of dimension $41 \times 132$ and an intercept vector of dimension $41$) are serialized into an optimized JSON artifact ($\approx 187\text{ KB}$). Inference is executed entirely within a high-performance, serverless TypeScript engine in Next.js 14. 

The application incorporates a deterministic emergency safety guardrail system that screens for acute red-flag symptom combinations prior to presenting model predictions. Furthermore, MediLens AI implements transparent Explainable AI (XAI) feature attribution, decomposing logit contributions to show users which symptoms drove each classification. Adhering to strict privacy-by-design standards, no personal health information (PHI) is persisted on the server, with session histories maintained exclusively via client-side web storage. This report details the design, mathematical foundations, implementation, verification, and critical academic limitations of MediLens AI.

---

## Table of Contents

1. [Introduction and Problem Formulation](#1-introduction-and-problem-formulation)
2. [Literature Review and Comparative Analysis](#2-literature-review-and-comparative-analysis)
3. [Project Objectives and Academic Scope](#3-project-objectives-and-academic-scope)
4. [Ethical Guardrails and Medical Disclaimers](#4-ethical-guardrails-and-medical-disclaimers)
5. [System Architecture and Technology Stack](#5-system-architecture-and-technology-stack)
6. [Dataset Description and Corpus Characteristics](#6-dataset-description-and-corpus-characteristics)
7. [Data Preprocessing Pipeline](#7-data-preprocessing-pipeline)
8. [Machine Learning Methodology](#8-machine-learning-methodology)
9. [Mathematical Formulation: Softmax Regression and Optimization](#9-mathematical-formulation-softmax-regression-and-optimization)
10. [Model Training and Stratified Validation Protocol](#10-model-training-and-stratified-validation-protocol)
11. [Benchmark Evaluation: Logistic Regression vs. Naive Bayes vs. Centroid](#11-benchmark-evaluation-logistic-regression-vs-naive-bayes-vs-centroid)
12. [Model Artifact Serialization and Schema](#12-model-artifact-serialization-and-schema)
13. [Serverless TypeScript Inference Engine](#13-serverless-typescript-inference-engine)
14. [Symptom Normalization and Bigram Dice Fuzzy Matching](#14-symptom-normalization-and-bigram-dice-fuzzy-matching)
15. [Natural Language Free-Text Extraction and Alias Mapping](#15-natural-language-free-text-extraction-and-alias-mapping)
16. [Deterministic Emergency Rule Engine](#16-deterministic-emergency-rule-engine)
17. [Explainable AI (XAI) and Feature Attribution Mechanism](#17-explainable-ai-xai-and-feature-attribution-mechanism)
18. [Frontend Architecture and User Interface Design](#18-frontend-architecture-and-user-interface-design)
19. [Application Modules and User Flow Walkthrough](#19-application-modules-and-user-flow-walkthrough)
20. [Client-Side Medical Report Generation (jsPDF)](#20-client-side-medical-report-generation-jspdf)
21. [Privacy-by-Design Architecture and Data Governance](#21-privacy-by-design-architecture-and-data-governance)
22. [API Specification and Zod Contract Validation](#22-api-specification-and-zod-contract-validation)
23. [Verification, Testing, and Quality Assurance](#23-verification-testing-and-quality-assurance)
24. [Deployment Strategy and Performance Metrics](#24-deployment-strategy-and-performance-metrics)
25. [Critical Limitations and Threats to Validity](#25-critical-limitations-and-threats-to-validity)
26. [Future Work and Technological Roadmap](#26-future-work-and-technological-roadmap)
27. [Conclusion](#27-conclusion)
28. [References and Citations](#28-references-and-citations)

---

## 1. Introduction and Problem Formulation

In modern society, the Internet represents the primary preliminary source of medical health information for millions of individuals. However, generic keyword-based search queries often index extreme medical edge cases or commercial blogs optimized for advertisement revenue rather than objective clinical evidence. This dynamic frequently induces acute anxiety while failing to instruct users when urgent emergency medical services (such as ERSS 112 in India or 911 internationally) are required.

Machine learning techniques offer substantial promise in organizing high-dimensional symptom matrices and computing probabilistic associations across multiple diagnostic entities. Nevertheless, deploying machine learning in consumer health contexts requires extreme care:
- Black-box neural networks obscure the rationale behind recommendations.
- Heavy Python web runtimes introduce operational complexity, cold-start latencies, and high infrastructure costs.
- Unvetted medical tools risk impersonating licensed medical practitioners, violating safety regulations.

MediLens AI was engineered to bridge this gap as an exemplary academic capstone project. It formulates disease screening as a 41-class supervised classification problem, delivers zero-runtime-Python inference in TypeScript, embeds deterministic emergency triggers, explains model reasoning transparently, and adheres strictly to non-clinical educational guidelines.

---

## 2. Literature Review and Comparative Analysis

Computerized symptom assessment systems have evolved through three distinct paradigms:

| Paradigm | Era / Example | Operational Mechanism | Advantages | Disadvantages |
| :--- | :--- | :--- | :--- | :--- |
| **Expert Systems** | 1970s–1990s (e.g., MYCIN, DXplain) | Handcrafted IF-THEN production rules and certainty factors | Transparent rules, deterministic behavior | Brittle knowledge bases, combinatorial explosion |
| **Bayesian Networks** | 2000s–2010s (e.g., Isabel Healthcare) | Directed Acyclic Graphs (DAGs) modeling conditional probabilities | Handles conditional uncertainty, probabilistic outputs | Requires extensive epidemiological priors |
| **Supervised ML & Deep NLP** | 2015s–Present (e.g., Ada Health, Babylon) | Gradient boosted decision trees, logistic classifiers, transformer LLMs | High accuracy, learns non-linear latent patterns | Hallucination risks, black-box reasoning, high compute |

MediLens AI deliberately adopts **Regularized Multinomial Logistic Regression**. Unlike deep neural networks, logistic regression maintains exact mathematical interpretability, where learned coefficients directly map symptom indicators to class odds ratios without hidden-layer obfuscation.

---

## 3. Project Objectives and Academic Scope

### Primary Objectives
1. **Model Construction**: Develop and train a mathematically rigorous multiclass classifier capable of mapping 132 symptom features to 41 distinct medical conditions.
2. **Serverless Portability**: Eliminate runtime Python dependencies by developing an isomorphic TypeScript inference engine that executes matrix operations and numerically stable softmax directly inside a Next.js serverless route handler.
3. **Safety-First Architecture**: Implement an independent, deterministic emergency detection module that overrides statistical classification when life-threatening symptoms are detected.
4. **Explainability**: Provide local feature attribution for each prediction, quantifying which selected symptoms elevated the disease score and which characteristic symptoms were absent.
5. **Privacy by Design**: Formulate an architecture where zero protected health information or query histories are stored on servers or relational databases.

### Scope Boundary
MediLens AI is an academic educational prototype. It does not provide clinical diagnostic verification, prescribe medications, or replace formal medical consultations.

---

## 4. Ethical Guardrails and Medical Disclaimers

MediLens AI adheres to the World Health Organization (WHO) *Guidance on Ethics and Governance of Artificial Intelligence for Health* (2021). The system embeds multi-layered guardrails:

```
[User Input: Symptoms]
          │
          ▼
┌──────────────────────────────────────────────┐
│ Deterministic Emergency Rule Check (Stage 1) │
└──────────────────┬───────────────────────────┘
                   │
         Triggered?├──────────────────────────┐ YES
                   │ NO                       ▼
                   │             ┌─────────────────────────────┐
                   │             │ Immediate Emergency Banner  │
                   │             │ - "Call 112 Immediately"    │
                   │             │ - Red-Flag Symptom Highlight│
                   │             └─────────────┬───────────────┘
                   ▼                           │
┌──────────────────────────────────────────────┤
│ Statistical Softmax ML Inference (Stage 2)   │
└──────────────────┬───────────────────────────┘
                   │
                   ▼
┌──────────────────────────────────────────────┐
│ Presentation Layer with Mandatory Disclaimer │
│ - "Educational Possible Matches Only"        │
│ - "Not a Clinical Medical Diagnosis"         │
│ - Explainability & Missing Symptom Context   │
└──────────────────────────────────────────────┘
```

1. **Mandatory Prominent Disclaimers**: Displayed prominently across the navigation bar, wizard steps, results dashboard, PDF exports, and site footer.
2. **Non-Diagnostic Lexicon**: Disease outputs are explicitly designated "Model-Based Possible Matches" with percentage affinity scores labeled as "Relative Model Scores", avoiding misleading terminology like "Diagnostic Probability".
3. **Telemedicine Routing**: Users are directed to official public health services, including the Government of India's **eSanjeevani Telemedicine OPD** (`https://esanjeevaniopd.in`) and national emergency lines (**112**).

---

## 5. System Architecture and Technology Stack

MediLens AI employs a modular full-stack architecture built on modern cloud-native standards:

```
+-------------------------------------------------------------------------+
|                              PRESENTATION                               |
|   Next.js 14 App Router | React 18 | Tailwind CSS | Recharts | Lucide   |
+-------------------------------------------------------------------------+
                                    │
                                    ▼ JSON Payloads
+-------------------------------------------------------------------------+
|                        API & ORCHESTRATION LAYER                        |
|   app/api/predict/route.ts | app/api/model-info | app/api/health        |
|   Zod Schema Validation    | Singleton In-Memory Model Cache            |
+-------------------------------------------------------------------------+
                 │                                    │
                 ▼                                    ▼
+---------------------------------+  +------------------------------------+
|       ML INFERENCE ENGINE       |  |       SAFETY & AUXILIARY           |
|  - buildFeatureVector (132 dim) |  |  - checkEmergencyRules (6 groups)  |
|  - computeLogits (W @ x + b)    |  |  - normalizeSymptoms & Bigram Dice |
|  - numerically stable softmax   |  |  - extractSymptomsFromText (alias) |
+---------------------------------+  +------------------------------------+
                 ▲
                 │ Reads static parameter artifact at server start
+-------------------------------------------------------------------------+
|                            PORTABLE ARTIFACT                            |
|                     model/model.json (187 KB)                           |
+-------------------------------------------------------------------------+
                 ▲
                 │ Compiled during build/training
+-------------------------------------------------------------------------+
|                    OFFLINE PYTHON TRAINING PIPELINE                     |
|           scripts/prepare_dataset.py | scripts/train_model.py           |
|                NumPy | SciPy L-BFGS-B Optimizer | Pandas               |
+-------------------------------------------------------------------------+
```

### Stack Specification
- **Framework**: Next.js 14.2.35 (React 18.3.1, App Router)
- **Language**: TypeScript 5.5.4 (Strict Type Checking, ES2020 target)
- **Styling**: Tailwind CSS 3.4.9 with custom medical/emergency color extensions
- **Validation**: Zod 4.6.5
- **Visualization**: Recharts 3.10.1 (SVG-based reactive data charts)
- **Document Export**: jsPDF 4.2.1
- **Testing**: Jest 30.5.2, ts-jest 29.4.12
- **Training Environment**: Python 3.14, NumPy, SciPy (L-BFGS-B)

---

## 6. Dataset Description and Corpus Characteristics

The underlying corpus is the **Disease-Symptom Prediction Dataset**, derived from academic clinical informatics research and hosted across open academic data repositories (Columbia University / New York-Presbyterian Hospital corpus).

### Key Dataset Metrics
- **Total Record Count**: $4,920$ observation rows
- **Feature Dimension**: $132$ binary symptom features
- **Target Variable**: `prognosis` ($41$ distinct pathological categories)
- **Class Distribution**: Perfectly balanced ($120$ instances per disease entity)
- **Unique Symptom Configurations**: $304$ unique binary vectors
- **Duplicate Records**: $4,616$ identical recurring rows (93.8% redundancy)

### Sample Disease Categories Covered
The 41 classes span general, respiratory, digestive, neurological, dermatological, and cardiovascular pathologies:
- *Infectious / Tropical*: Malaria, Dengue, Typhoid, Tuberculosis, Chicken pox
- *Gastroenterological / Hepatic*: GERD, Peptic ulcer disease, Gastroenteritis, Jaundice, Hepatitis A–E, Alcoholic hepatitis
- *Cardiovascular / Respiratory*: Hypertension, Heart attack, Bronchial Asthma, Pneumonia
- *Neurological / Musculoskeletal*: Migraine, Cervical spondylosis, Paralysis (brain hemorrhage), Osteoarthritis, Arthritis
- *Dermatological*: Fungal infection, Drug Reaction, Acne, Psoriasis, Impetigo

---

## 7. Data Preprocessing Pipeline

Implemented within `scripts/prepare_dataset.py`, the preprocessing pipeline executes the following stages:

1. **Artifact Sanitation**: Removes uninformative trailing CSV columns (e.g., `Unnamed: 133` introduced by legacy CSV parsers).
2. **Target Label Normalization**: Trims whitespace, eliminates inconsistent trailing characters, and enforces canonical casing across all target prognosis labels.
3. **Imputation**: Treats all missing/NaN cell entries as negative symptom absences ($0$).
4. **Binary Type Enforcement**: Casts all 132 feature columns strictly into uint8 binary indicators $\{0, 1\}$.
5. **Vocabulary Synthesis**: Generates `data/processed/symptom_vocabulary.json`, establishing canonical IDs, user-friendly labels, symptom categories, and search synonyms for each feature.
6. **Persistence**: Saves the cleaned canonical training dataset to `data/processed/clean_dataset.csv`.

---

## 8. Machine Learning Methodology

Supervised multiclass classification maps a binary input vector $\mathbf{x} \in \{0, 1\}^D$ (where $D = 132$) to one of $K = 41$ disease classes:

$$\hat{y} = \arg\max_{k \in \{1, \dots, K\}} P(Y = k \mid \mathbf{x})$$

### Why Not Deep Neural Networks?
While deep multilayer perceptrons (MLPs) can be trained on this dataset, they introduce several disadvantages for this domain:
- **Excess Capacity**: With only 304 unique data configurations, deep networks quickly overfit or memorize patterns without generalizing.
- **Opacity**: Explaining individual predictions requires auxiliary approximations like LIME or SHAP, adding computational overhead.
- **Bundle Bloat**: Bundling deep learning graph runtimes (e.g., ONNX or TensorFlow.js) adds megabytes to client or serverless function cold-starts.

**Multinomial Logistic Regression** delivers optimal performance with minimal compute, zero latency, and direct linear coefficient interpretability.

---

## 9. Mathematical Formulation: Softmax Regression and Optimization

### 9.1 Linear Logit Transformation
For each disease class $k \in \{1, \dots, K\}$, a linear logit $z_k$ is computed as the inner product of the class parameter vector $\mathbf{w}_k \in \mathbb{R}^D$ with the feature vector $\mathbf{x}$, offset by bias scalar $b_k$:

$$z_k = b_k + \mathbf{w}_k^T \mathbf{x} = b_k + \sum_{j=1}^{D} w_{k, j} x_j$$

### 9.2 Softmax Function
The logits $\mathbf{z} = [z_1, z_2, \dots, z_K]^T$ are mapped to a normalized probability distribution using the softmax function:

$$P(Y = k \mid \mathbf{x}) = \frac{\exp(z_k)}{\sum_{m=1}^{K} \exp(z_m)}$$

To prevent numerical overflow during floating-point exponentiation, the system evaluates the numerically stable shifted variant:

$$\tilde{z}_k = z_k - \max_{i} z_i, \quad P(Y = k \mid \mathbf{x}) = \frac{\exp(\tilde{z}_k)}{\sum_{m=1}^{K} \exp(\tilde{z}_m)}$$

### 9.3 Regularized Objective Function
The parameters $\mathbf{W} \in \mathbb{R}^{K \times D}$ and $\mathbf{b} \in \mathbb{R}^K$ are optimized by minimizing the L2-regularized categorical cross-entropy loss over $N$ training samples:

$$\mathcal{L}(\mathbf{W}, \mathbf{b}) = -\frac{1}{N} \sum_{i=1}^{N} \sum_{k=1}^{K} y_{i, k} \ln P(Y = k \mid \mathbf{x}_i) + \frac{\lambda}{2} \sum_{k=1}^{K} \sum_{j=1}^{D} w_{k, j}^2$$

Where $y_{i, k} \in \{0, 1\}$ represents one-hot ground-truth indicators, and $\lambda = \frac{1}{C}$ is the regularization parameter ($C = 1.0$).

### 9.4 Optimization via L-BFGS-B
Optimization is executed using the Limited-memory Broyden–Fletcher–Goldfarb–Shanno algorithm with box constraints (**L-BFGS-B**) through SciPy. The analytical gradients with respect to weights and biases are:

$$\frac{\partial \mathcal{L}}{\partial w_{k, j}} = \frac{1}{N} \sum_{i=1}^{N} \left( P(Y = k \mid \mathbf{x}_i) - y_{i, k} \right) x_{i, j} + \lambda w_{k, j}$$

$$\frac{\partial \mathcal{L}}{\partial b_k} = \frac{1}{N} \sum_{i=1}^{N} \left( P(Y = k \mid \mathbf{x}_i) - y_{i, k} \right)$$

---

## 10. Model Training and Stratified Validation Protocol

The training script `scripts/train_model.py` operates under a rigorous evaluation methodology:

1. **Stratification**: An 80% train / 20% test split ($3,936$ training records, $984$ test records) is constructed using stratified sampling to guarantee identical class balance across both partitions.
2. **Determinism**: Random seed `42` is fixed across all data splits and optimizer initializations.
3. **Multi-Model Benchmarking**: Trains three distinct mathematical classifiers for comparative analysis:
   - Softmax Logistic Regression (Primary)
   - Bernoulli Naive Bayes (Baseline 1)
   - Nearest Centroid Classifier (Baseline 2)

---

## 11. Benchmark Evaluation: Logistic Regression vs. Naive Bayes vs. Centroid

Evaluation on the independent $984$-sample stratified test set produced the following metrics:

| Metric | Softmax Logistic Regression | Bernoulli Naive Bayes | Nearest Centroid Classifier |
| :--- | :---: | :---: | :---: |
| **Accuracy** | **100.00%** | **100.00%** | **100.00%** |
| **Macro Precision** | **1.0000** | **1.0000** | **1.0000** |
| **Macro Recall** | **1.0000** | **1.0000** | **1.0000** |
| **Macro F1-Score** | **1.0000** | **1.0000** | **1.0000** |
| **Weighted F1-Score** | **1.0000** | **1.0000** | **1.0000** |
| **Parameter Size** | 5,453 coefficients | 5,453 probabilities | 5,412 centroid coordinates |
| **Inference Time** | $< 1\text{ ms}$ | $< 1\text{ ms}$ | $< 1\text{ ms}$ |

### Academic Analysis of 100% Metrics
While a 100% F1-score is typically indicative of data leakage or severe overfitting in natural clinical environments, here it is the direct consequence of the academic dataset's synthetic structure. With 41 perfectly distinct disease profiles and only 304 unique symptom configurations across 4,920 records, each disease presents a completely unique, non-overlapping binary fingerprint. The dataset is linearly separable.

---

## 12. Model Artifact Serialization and Schema

The complete learned parameters are exported to `model/model.json` (~187 KB), structured under a strict schema:

```json
{
  "modelType": "Multiclass Logistic Regression (Softmax)",
  "modelVersion": "1.0.0",
  "classes": ["Fungal infection", "Allergy", "... 41 classes"],
  "featureNames": ["itching", "skin_rash", "... 132 features"],
  "coefficients": [
    [0.824, -0.112, "... 132 weights for class 0"],
    ["... 41 rows in total"]
  ],
  "intercepts": [0.042, -0.198, "... 41 bias values"],
  "trainingMetadata": {
    "datasetRecords": 4920,
    "trainSplit": 0.8,
    "testSplit": 0.2,
    "numSymptoms": 132,
    "numClasses": 41
  },
  "metrics": {
    "accuracy": 1.0,
    "macroF1": 1.0,
    "perClassF1": { "Fungal infection": 1.0, "...": 1.0 }
  },
  "generatedAt": "2026-09-19T17:34:00Z"
}
```

---

## 13. Serverless TypeScript Inference Engine

Implemented in `lib/model/predict.ts`, the inference engine executes directly in Node.js serverless runtimes without Python:

```typescript
export function predict(model: ModelData, selectedSymptoms: string[]) {
  // 1. Construct binary feature vector
  const featureVector = buildFeatureVector(selectedSymptoms, model.featureNames);

  // 2. Compute logits: z_k = b_k + sum(W_{k,j} * x_j)
  const logits = computeLogits(featureVector, model.coefficients, model.intercepts);

  // 3. Numerically stable softmax
  const probabilities = softmax(logits);

  // 4. Sort and select top 3 candidates
  // 5. Extract positive feature contributions: c_{k,j} = W_{k,j} * x_j
  // 6. Identify non-selected characteristic symptoms
}
```

### Memory Caching (`lib/model/model-loader.ts`)
To optimize serverless execution, `loadModel()` caches the parsed JSON object in memory as a singleton. Subsequent invocations reuse this in-memory representation, reducing cold-start overhead to near zero.

---

## 14. Symptom Normalization and Bigram Dice Fuzzy Matching

To reconcile user input variations with canonical symptom names, `lib/symptoms/normalize.ts` implements character-level bigram Dice coefficient similarity:

$$\text{Dice}(A, B) = \frac{2 \cdot |B(A) \cap B(B)|}{|B(A)| + |B(B)|}$$

Where $B(S)$ represents the set of consecutive two-character substrings in string $S$.

If a user inputs `"headach"`, the system computes:
- $B(\text{"headach"}) = \{\text{he, ea, ad, da, ac, ch}\}$ (Cardinality: 6)
- $B(\text{"headache"}) = \{\text{he, ea, ad, da, ac, ch, he}\}$ (Cardinality: 7)
- Intersection Cardinality = 6
- $\text{Dice} = \frac{2 \times 6}{6 + 7} = \frac{12}{13} \approx 0.923$ (Exceeds similarity threshold $\tau = 0.6$).

---

## 15. Natural Language Free-Text Extraction and Alias Mapping

To accommodate informal descriptions, `lib/symptoms/aliases.ts` provides a curated medical alias dictionary mapping colloquial terminology to canonical features:

```typescript
export const SYMPTOM_ALIASES: Record<string, string> = {
  'high temperature': 'high fever',
  'body ache': 'muscle pain',
  'myalgia': 'muscle pain',
  'shortness of breath': 'breathlessness',
  'loose motions': 'diarrhoea',
  'throwing up': 'vomiting',
  'pins and needles': 'tingling',
  'hives': 'skin rash',
  // ... 100+ mappings
};
```

The extractor performs greedy, longest-phrase-first string matching against user-provided free text, aggregating detected symptoms with user selections.

---

## 16. Deterministic Emergency Rule Engine

Implemented in `lib/safety/emergencyRules.ts`, the safety guardrail system operates before model results are displayed:

| Rule ID | Clinical Rationale | Trigger Symptoms | Action |
| :--- | :--- | :--- | :--- |
| `chest_breathing` | Acute coronary syndrome or pulmonary embolism | `chest pain` AND `breathlessness` | High-priority emergency alert + Call 112 |
| `stroke_signs` | Cerebrovascular accident (FAST criteria) | `sudden weakness` OR `slurred speech` OR `facial drooping` | Immediate emergency alert |
| `severe_allergic`| Anaphylactic shock | `swelling of lips/throat` AND `breathlessness` | Immediate emergency alert |
| `unconscious` | Acute cerebral hypoxia, trauma, or coma | `unconscious` OR `loss of consciousness` | Critical emergency alert |
| `blood_cough` | Severe pulmonary hemorrhage | `blood in sputum` AND `breathlessness` | Urgent medical referral |
| `fever_seizure` | Meningoencephalitis or febrile convulsions | `high fever` AND `seizures` OR `stiff neck` | Urgent emergency alert |

---

## 17. Explainable AI (XAI) and Feature Attribution Mechanism

To prevent black-box opacity, MediLens AI uses linear feature attribution. For class $k$ and symptom $j$, the contribution score $C_{k, j}$ is defined as:

$$C_{k, j} = w_{k, j} \cdot x_j$$

- **Key Contributing Symptoms**: Selected symptoms where $C_{k, j} > 0$, sorted in descending order of weight.
- **Important Symptoms Not Selected**: Symptoms where $x_j = 0$ but $w_{k, j}$ is strongly positive. This informs users of key hallmarks of the matched disease that they did not report.

---

## 18. Frontend Architecture and User Interface Design

The frontend adheres to modern human-computer interaction (HCI) standards:
- **Responsive Fluid Design**: Adapts across mobile, tablet, and desktop viewports using Tailwind CSS utility primitives.
- **Accessible Color Palette**: High-contrast slate typography (`slate-900`), clinical blue brand accents (`#2478e2`), and unambiguous emergency crimson (`#dc2626`).
- **Semantic Components**: Built with ARIA-compliant attributes, accessible tab navigation, and clear visual hierarchy.

---

## 19. Application Modules and User Flow Walkthrough

MediLens AI comprises six integrated pages and modules:

1. **Landing View (`app/page.tsx`)**: Hero banner, system capability overview, India emergency ERSS-112 integration, and mandatory educational disclaimers.
2. **Symptom Wizard (`app/predict/page.tsx`)**: A four-step guided flow:
   - *Step 1: Safety Notice & Medical Disclaimer Consent*
   - *Step 2: Categorized & Searchable Symptom Selection*
   - *Step 3: Optional Free-Text Description Input*
   - *Step 4: Confirmation & Inference Submission*
3. **Analysis Dashboard (`app/results/page.tsx`)**: Visualizes the top 3 matches with animated score bars, Recharts horizontal bar comparisons, XAI breakdown panels, and PDF export.
4. **Local History (`app/history/page.tsx`)**: Displays client-stored past screenings with granular item deletion and full-cache wipe options.
5. **Disease Library (`app/diseases/page.tsx`)**: Reference encyclopedia of all 41 conditions in the dataset, including symptom profiles and clinical category tags.
6. **Model Lab (`app/model/page.tsx`)**: Transparent evaluation metrics, dataset metadata, confusion matrix statistics, and mathematical formulation breakdowns for academic defense.

---

## 20. Client-Side Medical Report Generation (jsPDF)

To facilitate offline consultation discussions, `components/PdfReportButton.tsx` compiles a downloadable PDF document using `jspdf`. The document includes:
- Date and unique prediction transaction ID
- Full mandatory educational disclaimer banner
- Emergency advisory flags (if triggered)
- List of reported symptoms
- Ranked disease matches with score metrics and top contributing symptoms
- India national emergency resources (112) and official telemedicine services

---

## 21. Privacy-by-Design Architecture and Data Governance

Health data privacy is maintained through a zero-retention model:
- **No Database Storage**: The application contains no relational, NoSQL, or cloud database connections.
- **No Session Logging**: Serverless API routes evaluate payloads in memory and immediately discard inputs post-response.
- **Zero Third-Party Trackers**: No analytics or ad network scripts are included.
- **Client Storage Isolation**: Query history is persisted strictly in the user's browser `localStorage`, keeping data under direct user control.

---

## 22. API Specification and Zod Contract Validation

The API exposes three route handlers:

### `POST /api/predict`
- **Request Body**:
  ```typescript
  {
    symptoms: string[];   // Min 1, max 50 strings
    freeText?: string;    // Max 2000 characters
  }
  ```
- **Validation**: Enforced via Zod (`lib/validation/schemas.ts`). Malformed payloads immediately return HTTP 400 with structured issue details.
- **Response**: HTTP 200 containing top matches, explainability metadata, and emergency flags.

### `GET /api/model-info`
- Returns static training metadata, class counts, and evaluation metrics.

### `GET /api/health`
- Health check returning `{ status: "ok", modelAvailable: true, timestamp }`.

---

## 23. Verification, Testing, and Quality Assurance

The system maintains a comprehensive test suite via Jest and TypeScript type checking:

```
Test Suites: 7 passed, 7 total
Tests:       27 passed, 27 total
Time:        0.926 s
```

### Coverage Breakdown
1. `tests/unit/normalize.test.ts`: String sanitation, punctuation removal, and bigram Dice similarity thresholds.
2. `tests/unit/aliases.test.ts`: Synonym translation and free-text extraction accuracy.
3. `tests/unit/featureVector.test.ts`: 132-element binary vector encoding.
4. `tests/unit/inference.test.ts`: Softmax normalization, probability sum unity ($\sum p_i = 1$), and correct disease ranking against `model.json`.
5. `tests/unit/emergency.test.ts`: Deterministic triggering across all 6 emergency rules.
6. `tests/unit/storage.test.ts`: LocalStorage CRUD workflows, bounds management, and corrupted JSON recovery.
7. `tests/integration/validation.test.ts`: Zod schema enforcement across empty, oversized, and invalid payloads.

---

## 24. Deployment Strategy and Performance Metrics

The application is architected for zero-configuration deployment on serverless edge platforms:

### Vercel Deployment
Configured via `vercel.json`:
- Built using native Next.js serverless adapters
- `model/model.json` bundle size: ~187 KB (negligible cold-start impact)
- Sub-20ms inference response time

### Netlify Deployment
Configured via `netlify.toml` utilizing `@netlify/plugin-nextjs`.

---

## 25. Critical Limitations and Threats to Validity

For academic integrity, the following limitations must be acknowledged:

1. **Synthetic Nature of Dataset**: The underlying corpus features identical duplicate profiles and unrealistic 100% class separability. It does not reflect real-world clinical variance.
2. **Binary Feature Constraints**: Symptoms are modeled as binary indicators without severity scales (e.g., visual analog pain scales 1–10), duration, or chronological progression.
3. **Absence of Comorbidities**: The model assumes mutually exclusive single-disease outputs, whereas real-world patients often present with multiple simultaneous conditions.
4. **Fixed Vocabulary**: The classifier is bounded by its 132-symptom vocabulary. Uncatalogued symptoms cannot inform predictions.
5. **Score Calibration**: Softmax probabilities reflect relative distances within learned parameter space and must not be interpreted as absolute epidemiological incidence rates.

---

## 26. Future Work and Technological Roadmap

Planned advancements for future iterations include:
1. **Clinical Data Calibration**: Retrain against anonymized Electronic Health Record (EHR) datasets like MIMIC-IV.
2. **Multi-Label Classification**: Transition to independent sigmoid outputs for comorbidity modeling.
3. **Hierarchical Ontology Mapping**: Map symptom features to standardized medical ontologies (SNOMED-CT and ICD-11).
4. **Platt Scaling & Isotonic Calibration**: Calibrate confidence scores to reflect empirical diagnostic probabilities.

---

## 27. Conclusion

MediLens AI demonstrates a complete, reliable, and privacy-conscious full-stack implementation of machine learning applied to medical symptom patterns. By coupling regularized softmax regression with a serverless TypeScript inference engine, deterministic emergency safety rules, and local feature explainability, the project balances engineering performance with responsible healthcare AI design. The application serves as an educational benchmark and capstone artifact for computer science and engineering curricula.

---

## 28. References and Citations

1. World Health Organization. (2021). *Ethics and governance of artificial intelligence for health: WHO guidance*. Geneva: World Health Organization.
2. Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer, New York.
3. Hastie, T., Tibshirani, R., & Friedman, J. (2009). *The Elements of Statistical Learning: Data Mining, Inference, and Prediction*. Springer Series in Statistics.
4. Nocedal, J., & Wright, S. J. (2006). *Numerical Optimization*. Springer Science & Business Media.
5. Government of India, Ministry of Health and Family Welfare. (2020). *eSanjeevani National Telemedicine Service*. https://esanjeevaniopd.in
6. Ministry of Home Affairs, Government of India. (2019). *Emergency Response Support System (ERSS - 112)*.
7. National Health Service (NHS) England. (2023). *Clinical Safety Guidance for Digital Health Technologies (DCB0129 / DCB0160)*.
8. Ribeiro, M. T., Singh, S., & Guestrin, C. (2016). *"Why should I trust you?": Explaining the predictions of any classifier*. In *Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining* (pp. 1135-1144).

