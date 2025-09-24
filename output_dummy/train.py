
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.multioutput import MultiOutputClassifier
import joblib
import os

# Define file paths
OUTPUT_DIR = 'D:/Academics/Reserch projects/output'
FEATURES_PATH = os.path.join(OUTPUT_DIR, 'features.csv')
TARGETS_PATH = os.path.join(OUTPUT_DIR, 'targets.csv')
MODEL_PATH = os.path.join(OUTPUT_DIR, 'multi_objective_model.joblib')

# Load the data
X = pd.read_csv(FEATURES_PATH)
y = pd.read_csv(TARGETS_PATH)

# Split data into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Save the test set for evaluation later
X_test.to_csv(os.path.join(OUTPUT_DIR, 'X_test.csv'), index=False)
y_test.to_csv(os.path.join(OUTPUT_DIR, 'y_test.csv'), index=False)

# Define the model
# Using a RandomForestClassifier as the base estimator
base_estimator = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)

# Wrap with MultiOutputClassifier for multi-objective prediction
multi_output_model = MultiOutputClassifier(base_estimator)

# Train the model
print("Training the multi-objective model...")
multi_output_model.fit(X_train, y_train)
print("Model training complete.")

# Save the trained model
joblib.dump(multi_output_model, MODEL_PATH)

print(f"Model saved to {MODEL_PATH}")
