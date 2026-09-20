# Dataset License Notes

## Dataset: Disease-Symptom Prediction Dataset

**Original Source**: Publicly hosted academic research dataset  
**Kaggle URL**: https://www.kaggle.com/datasets/itachi9604/disease-symptom-description-dataset  
**GitHub Mirror**: https://github.com/anujdutt9/Disease-Prediction-from-Symptoms

---

## Usage in This Project

This dataset is used exclusively for:

1. **Academic research and education** — as a final-year engineering college project demonstrating machine learning techniques
2. **Non-commercial purposes** — this project does not generate revenue, is not deployed as a commercial product, and is not used for any commercial diagnostic service
3. **Transparent ML demonstration** — dataset limitations are explicitly documented in `docs/DATASET_NOTES.md`

The training data (`data/raw/training_data.csv`) is used to train a Logistic Regression classifier and export its learned parameters to `model/model.json`. The model artifact is a mathematical abstraction derived from the dataset and does not reproduce the raw training records.

---

## Disclaimer

- The dataset was obtained from publicly accessible academic repositories
- It is not a proprietary or confidential clinical dataset
- It contains no personal health information (PHI) or patient identifiers
- The original compilers/distributors have not reviewed, endorsed, or validated this project's use of the dataset

---

## Third-Party Packages

All npm packages are distributed under their respective open-source licenses (MIT, Apache 2.0, BSD). See `node_modules` for individual package licenses. Key packages:

| Package | License |
|---------|---------|
| Next.js | MIT |
| React | MIT |
| Tailwind CSS | MIT |
| Recharts | MIT |
| Zod | MIT |
| jsPDF | MIT |
| Lucide React | ISC |
| Framer Motion | MIT |
| TypeScript | Apache 2.0 |

Python scientific stack:

| Package | License |
|---------|---------|
| NumPy | BSD |
| SciPy | BSD |
| Pandas | BSD |

---

## Academic Project Statement

This is a **non-commercial academic capstone project** created by a college student for educational demonstration of machine learning applied to public health data. It is not intended for clinical use, is not medically validated, and explicitly disclaims any medical accuracy or diagnostic function.

