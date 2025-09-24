import pandas as pd
import joblib
import numpy as np
from sklearn.metrics import classification_report, confusion_matrix
import os

# Define file paths
OUTPUT_DIR = 'D:/Academics/Reserch projects/output'
MODEL_PATH = os.path.join(OUTPUT_DIR, 'multi_objective_model.joblib')
X_TEST_PATH = os.path.join(OUTPUT_DIR, 'X_test.csv')
Y_TEST_PATH = os.path.join(OUTPUT_DIR, 'y_test.csv')
PERSONA_CLASSES_PATH = os.path.join(OUTPUT_DIR, 'persona_classes.npy')
SESSION_PREF_CLASSES_PATH = os.path.join(OUTPUT_DIR, 'session_length_pref_classes.npy')
REPORT_PATH = os.path.join(OUTPUT_DIR, 'evaluation_report.txt')

# Load the model, test data, and class labels
model = joblib.load(MODEL_PATH)
X_test = pd.read_csv(X_TEST_PATH)
y_test = pd.read_csv(Y_TEST_PATH)

persona_classes = np.load(PERSONA_CLASSES_PATH, allow_pickle=True)
session_pref_classes = np.load(SESSION_PREF_CLASSES_PATH, allow_pickle=True)

# Make predictions
y_pred = model.predict(X_test)

# Create a DataFrame for predictions
y_pred_df = pd.DataFrame(y_pred, columns=y_test.columns)

# --- Evaluation ---

with open(REPORT_PATH, 'w') as f:
    f.write("Multi-Objective Classification Model Evaluation Report\n")
    f.write("="*50 + "\n\n")

    # Overall Accuracy (Exact Match Ratio)
    exact_match_ratio = np.all(y_test.values == y_pred_df.values, axis=1).mean()
    f.write(f"Exact Match Ratio (Subset Accuracy): {exact_match_ratio:.4f}\n")
    f.write("This metric measures the percentage of samples for which all predicted labels match the true labels exactly.\n\n")
    f.write("-"*50 + "\n")

    # Target 1: Persona
    f.write("\nTarget 1: Persona Classification\n")
    f.write("-"*30 + "\n")
    persona_true = y_test['persona_encoded']
    persona_pred = y_pred_df['persona_encoded']
    
    f.write("Classification Report:\n")
    f.write(classification_report(persona_true, persona_pred, target_names=persona_classes))
    f.write("\nConfusion Matrix:\n")
    f.write(str(pd.DataFrame(confusion_matrix(persona_true, persona_pred), index=persona_classes, columns=persona_classes)))
    f.write("\n\n")

    # Target 2: Session Length Preference
    f.write("Target 2: Session Length Preference Classification\n")
    f.write("-"*50 + "\n")
    session_true = y_test['session_length_pref_encoded']
    session_pred = y_pred_df['session_length_pref_encoded']

    f.write("Classification Report:\n")
    f.write(classification_report(session_true, session_pred, target_names=session_pref_classes))
    f.write("\nConfusion Matrix:\n")
    f.write(str(pd.DataFrame(confusion_matrix(session_true, session_pred), index=session_pref_classes, columns=session_pref_classes)))

print(f"Evaluation report saved to {REPORT_PATH}")

# Also print the report to the console
with open(REPORT_PATH, 'r') as f:
    print(f.read())