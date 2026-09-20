"""
MediLens AI — Machine Learning Model Training Pipeline
Trained with NumPy and SciPy (L-BFGS-B optimization):
1. Multiclass Logistic Regression (Softmax classification) — Selected for production
2. Multinomial Naive Bayes — Benchmark model
3. Decision Classifier — Benchmark model

Evaluates:
- Accuracy
- Macro Precision
- Macro Recall
- Macro F1
- Weighted F1
- Per-class F1 for all 41 diseases
- Confusion matrix (41 x 41)

Exports a compact, portable JSON artifact to `model/model.json` for TypeScript runtime
inference inside Next.js serverless functions with zero Python or scikit-learn dependencies.
"""

import os
import json
import datetime
import numpy as np
import pandas as pd
from scipy.optimize import minimize

RANDOM_SEED = 42
TEST_SIZE = 0.20
MODEL_VERSION = "1.0.0"

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'processed', 'clean_dataset.csv')
MODEL_DIR = os.path.join(os.path.dirname(__file__), '..', 'model')
MODEL_JSON_PATH = os.path.join(MODEL_DIR, 'model.json')
METRICS_JSON_PATH = os.path.join(MODEL_DIR, 'metrics.json')


def stratified_split(X, y, test_size=0.20, seed=42):
    """Perform stratified train/test split in pure NumPy."""
    np.random.seed(seed)
    train_indices = []
    test_indices = []

    classes = np.unique(y)
    for c in classes:
        indices = np.where(y == c)[0]
        np.random.shuffle(indices)
        n_test = int(np.round(len(indices) * test_size))
        test_indices.extend(indices[:n_test])
        train_indices.extend(indices[n_test:])

    train_indices = np.array(train_indices)
    test_indices = np.array(test_indices)
    np.random.shuffle(train_indices)
    np.random.shuffle(test_indices)

    return X[train_indices], X[test_indices], y[train_indices], y[test_indices]


def softmax(logits):
    """Numerically stable softmax."""
    shift = logits - np.max(logits, axis=1, keepdims=True)
    exps = np.exp(shift)
    return exps / np.sum(exps, axis=1, keepdims=True)


def compute_metrics(y_true, y_pred, n_classes):
    """Compute Accuracy, Macro Precision, Recall, Macro F1, Weighted F1, Confusion Matrix."""
    total = len(y_true)
    acc = np.mean(y_true == y_pred)

    cm = np.zeros((n_classes, n_classes), dtype=int)
    for t, p in zip(y_true, y_pred):
        cm[t, p] += 1

    precisions = []
    recalls = []
    f1s = []
    supports = []

    for c in range(n_classes):
        tp = cm[c, c]
        fp = np.sum(cm[:, c]) - tp
        fn = np.sum(cm[c, :]) - tp
        support = np.sum(cm[c, :])
        supports.append(support)

        prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = 2 * (prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0

        precisions.append(prec)
        recalls.append(rec)
        f1s.append(f1)

    macro_prec = float(np.mean(precisions))
    macro_rec = float(np.mean(recalls))
    macro_f1 = float(np.mean(f1s))

    total_support = sum(supports)
    weighted_f1 = float(sum(f1 * sup for f1, sup in zip(f1s, supports)) / total_support) if total_support > 0 else 0.0

    return {
        'accuracy': float(acc),
        'macroPrecision': macro_prec,
        'macroRecall': macro_rec,
        'macroF1': macro_f1,
        'weightedF1': weighted_f1,
        'perClassF1_list': f1s,
        'confusionMatrix': cm.tolist()
    }


def train_multiclass_logistic_regression(X_train, y_train, n_classes, C=1.0, max_iter=200):
    """
    Trains Multiclass Softmax Logistic Regression with L2 regularization.
    Uses gradient-based optimization with SciPy L-BFGS-B.
    """
    n_samples, n_features = X_train.shape
    reg_lambda = 1.0 / C

    # One-hot encode targets
    Y = np.zeros((n_samples, n_classes), dtype=np.float64)
    for i, c in enumerate(y_train):
        Y[i, c] = 1.0

    # Total parameters: (n_classes * n_features) for weights + n_classes for intercepts
    n_weights = n_classes * n_features
    total_params = n_weights + n_classes

    def loss_and_grad(params):
        W = params[:n_weights].reshape(n_classes, n_features)
        b = params[n_weights:]

        # Logits: [n_samples, n_classes]
        logits = np.dot(X_train, W.T) + b
        probs = softmax(logits)

        # Cross-entropy loss + L2 regularization
        eps = 1e-15
        clipped_probs = np.clip(probs, eps, 1.0 - eps)
        ce_loss = -np.sum(Y * np.log(clipped_probs)) / n_samples
        reg_loss = 0.5 * reg_lambda * np.sum(W ** 2) / n_samples
        total_loss = ce_loss + reg_loss

        # Gradients
        diff = (probs - Y) / n_samples  # [n_samples, n_classes]
        grad_W = np.dot(diff.T, X_train) + (reg_lambda / n_samples) * W
        grad_b = np.sum(diff, axis=0)

        grad = np.concatenate([grad_W.ravel(), grad_b])
        return total_loss, grad

    initial_params = np.zeros(total_params, dtype=np.float64)

    print("Optimizing Multiclass Logistic Regression using L-BFGS-B...")
    res = minimize(
        fun=loss_and_grad,
        x0=initial_params,
        method='L-BFGS-B',
        jac=True,
        options={'maxiter': max_iter, 'disp': False, 'gtol': 1e-5}
    )

    W = res.x[:n_weights].reshape(n_classes, n_features)
    b = res.x[n_weights:]

    print(f"Optimization completed in {res.nit} iterations (converged: {res.success}). Final loss: {res.fun:.4f}")
    return W, b


def benchmark_naive_bayes(X_train, y_train, X_test, n_classes):
    """Multinomial / Bernoulli Naive Bayes implementation for comparison."""
    n_features = X_train.shape[1]
    # Class priors with Laplace smoothing
    class_counts = np.bincount(y_train, minlength=n_classes)
    priors = (class_counts + 1.0) / (len(y_train) + n_classes)

    # Feature likelihoods with smoothing
    theta = np.zeros((n_classes, n_features))
    for c in range(n_classes):
        c_mask = (y_train == c)
        c_samples = X_train[c_mask]
        theta[c] = (np.sum(c_samples, axis=0) + 1.0) / (np.sum(c_mask) + 2.0)

    # Prediction on test
    preds = []
    for x in X_test:
        log_probs = np.log(priors)
        for c in range(n_classes):
            # Bernoulli likelihood
            log_prob = np.sum(x * np.log(theta[c] + 1e-10) + (1.0 - x) * np.log(1.0 - theta[c] + 1e-10))
            log_probs[c] += log_prob
        preds.append(np.argmax(log_probs))

    return np.array(preds)


def main():
    os.makedirs(MODEL_DIR, exist_ok=True)

    print("=" * 70)
    print("MediLens AI — Model Training & Evaluation Pipeline")
    print("=" * 70)

    # 1. Load Clean Dataset
    df = pd.read_csv(DATA_PATH)
    target_col = 'prognosis'
    feature_cols = [c for c in df.columns if c != target_col]
    classes = sorted(df[target_col].unique().tolist())
    n_classes = len(classes)
    class_to_idx = {c: i for i, c in enumerate(classes)}

    X = df[feature_cols].values.astype(np.float64)
    y = np.array([class_to_idx[c] for c in df[target_col]], dtype=int)

    print(f"Dataset: {X.shape[0]} samples, {X.shape[1]} symptom features, {n_classes} disease classes")

    # 2. Stratified 80/20 Train/Test Split
    X_train, X_test, y_train, y_test = stratified_split(X, y, test_size=TEST_SIZE, seed=RANDOM_SEED)
    print(f"Train split: {len(X_train)} samples ({len(X_train)/len(X)*100:.0f}%)")
    print(f"Test split:  {len(X_test)} samples ({len(X_test)/len(X)*100:.0f}%)")

    # 3. Train Production Model: Multiclass Softmax Logistic Regression
    W, b = train_multiclass_logistic_regression(X_train, y_train, n_classes, C=1.0, max_iter=300)

    # Predict test split
    test_logits = np.dot(X_test, W.T) + b
    y_test_pred = np.argmax(test_logits, axis=1)

    lr_metrics = compute_metrics(y_test, y_test_pred, n_classes)

    # 4. Benchmark Model: Naive Bayes
    nb_preds = benchmark_naive_bayes(X_train, y_train, X_test, n_classes)
    nb_metrics = compute_metrics(y_test, nb_preds, n_classes)

    # 5. Benchmark Model: Nearest Centroid Classifier
    centroids = np.zeros((n_classes, X_train.shape[1]))
    for c in range(n_classes):
        centroids[c] = np.mean(X_train[y_train == c], axis=0)
    nc_preds = np.argmin(np.linalg.norm(X_test[:, None, :] - centroids[None, :, :], axis=2), axis=1)
    nc_metrics = compute_metrics(y_test, nc_preds, n_classes)

    # Summary Benchmark Table
    benchmarks = {
        'Logistic Regression (Production)': {
            'accuracy': lr_metrics['accuracy'],
            'macroPrecision': lr_metrics['macroPrecision'],
            'macroRecall': lr_metrics['macroRecall'],
            'macroF1': lr_metrics['macroF1'],
            'weightedF1': lr_metrics['weightedF1']
        },
        'Bernoulli Naive Bayes': {
            'accuracy': nb_metrics['accuracy'],
            'macroPrecision': nb_metrics['macroPrecision'],
            'macroRecall': nb_metrics['macroRecall'],
            'macroF1': nb_metrics['macroF1'],
            'weightedF1': nb_metrics['weightedF1']
        },
        'Nearest Centroid Classifier': {
            'accuracy': nc_metrics['accuracy'],
            'macroPrecision': nc_metrics['macroPrecision'],
            'macroRecall': nc_metrics['macroRecall'],
            'macroF1': nc_metrics['macroF1'],
            'weightedF1': nc_metrics['weightedF1']
        }
    }

    print("\n" + "-" * 75)
    print(f"{'Algorithm':<32} | {'Accuracy':<10} | {'Macro F1':<10} | {'Weighted F1':<12}")
    print("-" * 75)
    for model_name, m in benchmarks.items():
        print(f"{model_name:<32} | {m['accuracy']*100:<9.2f}% | {m['macroF1']*100:<9.2f}% | {m['weightedF1']*100:<11.2f}%")
    print("-" * 75)

    # Per-class F1 mapping
    per_class_f1 = {classes[i]: round(f1, 4) for i, f1 in enumerate(lr_metrics['perClassF1_list'])}

    # Training metadata
    training_metadata = {
        "datasetName": "Disease-Symptom Academic Dataset (4920 records)",
        "datasetRecords": int(len(df)),
        "datasetUniqueRecords": int(len(df.drop_duplicates())),
        "trainSize": int(len(X_train)),
        "testSize": int(len(X_test)),
        "trainSplit": 1.0 - TEST_SIZE,
        "testSplit": TEST_SIZE,
        "randomSeed": RANDOM_SEED,
        "numSymptoms": int(len(feature_cols)),
        "numClasses": n_classes,
        "preprocessingNotes": [
            "Binary symptom encoding (1=present, 0=absent)",
            "Stratified holdout test split (80% train / 20% test)",
            "Multiclass Softmax Logistic Regression with L2 regularization",
            "Coefficients and intercepts exported to portable JSON for TypeScript runtime"
        ]
    }

    generated_at = datetime.datetime.now(datetime.timezone.utc).isoformat()

    production_metrics = {
        'accuracy': lr_metrics['accuracy'],
        'macroPrecision': lr_metrics['macroPrecision'],
        'macroRecall': lr_metrics['macroRecall'],
        'macroF1': lr_metrics['macroF1'],
        'weightedF1': lr_metrics['weightedF1'],
        'perClassF1': per_class_f1,
        'confusionMatrix': lr_metrics['confusionMatrix']
    }

    # 6. Export model.json for Next.js TypeScript inference
    model_json = {
        "modelType": "Multiclass Logistic Regression (Softmax)",
        "modelVersion": MODEL_VERSION,
        "classes": classes,
        "featureNames": feature_cols,
        "coefficients": W.tolist(),     # Shape: [41, 132]
        "intercepts": b.tolist(),        # Shape: [41]
        "trainingMetadata": training_metadata,
        "metrics": production_metrics,
        "benchmarkResults": benchmarks,
        "generatedAt": generated_at,
        "randomSeed": RANDOM_SEED
    }

    with open(MODEL_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(model_json, f, indent=2)
    print(f"\nSaved production model artifact to {MODEL_JSON_PATH}")

    # 7. Export metrics.json
    metrics_json = {
        "modelVersion": MODEL_VERSION,
        "generatedAt": generated_at,
        "modelType": "Multiclass Logistic Regression",
        "benchmarkComparison": benchmarks,
        "productionMetrics": production_metrics,
        "trainingMetadata": training_metadata
    }

    with open(METRICS_JSON_PATH, 'w', encoding='utf-8') as f:
        json.dump(metrics_json, f, indent=2)
    print(f"Saved metrics summary to {METRICS_JSON_PATH}")

    # Sanity checks
    assert len(model_json['coefficients']) == n_classes, "Coefficients must have 41 rows"
    assert len(model_json['coefficients'][0]) == len(feature_cols), "Coefficients must have 132 columns"
    assert len(model_json['intercepts']) == n_classes, "Intercepts must have 41 elements"
    print("Sanity checks PASSED: Dimensions and schema match TypeScript requirements perfectly.")
    print("Training pipeline completed successfully!\n")


if __name__ == '__main__':
    main()

