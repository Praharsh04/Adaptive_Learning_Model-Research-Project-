
import pandas as pd
from sklearn.preprocessing import MultiLabelBinarizer, LabelEncoder
import numpy as np
import os

# Define file paths
PROFILES_PATH = 'D:/Academics/Reserch projects/Datasets/student_profiles_10000.csv'
INTERACTIONS_PATH = 'D:/Academics/Reserch projects/Datasets/student_interactions_10000.csv'
OUTPUT_DIR = 'D:/Academics/Reserch projects/output'

# Create output directory if it doesn't exist
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Load profiles data
profiles_df = pd.read_csv(PROFILES_PATH)

# Process interactions data in chunks
chunk_size = 100000
interaction_aggregates = []

for chunk in pd.read_csv(INTERACTIONS_PATH, chunksize=chunk_size):
    # Convert timestamp to datetime
    chunk['timestamp'] = pd.to_datetime(chunk['timestamp'])

    # Aggregate features
    agg = chunk.groupby('student_id').agg(
        avg_time_taken=pd.NamedAgg(column='time_taken_seconds', aggfunc='mean'),
        std_time_taken=pd.NamedAgg(column='time_taken_seconds', aggfunc='std'),
        total_attempts=pd.NamedAgg(column='attempt_number', aggfunc='sum'),
        avg_hints_used=pd.NamedAgg(column='hints_used', aggfunc='mean'),
        avg_confidence=pd.NamedAgg(column='confidence_rating', aggfunc='mean'),
        unique_quizzes=pd.NamedAgg(column='quiz_id', aggfunc='nunique'),
        total_interactions=pd.NamedAgg(column='student_id', aggfunc='size')
    )
    interaction_aggregates.append(agg)

# Concatenate and re-aggregate results from all chunks
interactions_agg_df = pd.concat(interaction_aggregates)
interactions_agg_df = interactions_agg_df.groupby('student_id').agg(
    avg_time_taken=('avg_time_taken', 'mean'),
    std_time_taken=('std_time_taken', 'mean'),
    total_attempts=('total_attempts', 'sum'),
    avg_hints_used=('avg_hints_used', 'mean'),
    avg_confidence=('avg_confidence', 'mean'),
    unique_quizzes=('unique_quizzes', 'sum'),
    total_interactions=('total_interactions', 'sum')
).reset_index()

# Merge aggregated interaction data with profiles
merged_df = pd.merge(profiles_df, interactions_agg_df, on='student_id', how='left')

# --- Feature Engineering ---

# Fill NaNs in aggregated columns (for students with no interactions)
for col in interactions_agg_df.columns:
    if col != 'student_id':
        if merged_df[col].dtype == 'object':
            merged_df[col].fillna('missing', inplace=True)
        else:
            merged_df[col].fillna(0, inplace=True)

# Encode 'preferred_topics'
merged_df['preferred_topics'] = merged_df['preferred_topics'].fillna('none')
mlb = MultiLabelBinarizer()
topic_features = mlb.fit_transform(merged_df['preferred_topics'].str.split('|'))
topic_df = pd.DataFrame(topic_features, columns=mlb.classes_, index=merged_df.index)

# One-hot encode other categorical features
categorical_cols = ['socioeconomic_status', 'device_preference']
merged_df = pd.get_dummies(merged_df, columns=categorical_cols, drop_first=True)

# Combine all features
features_df = pd.concat([merged_df.drop(['preferred_topics', 'student_id', 'registration_date', 'timezone'], axis=1), topic_df], axis=1)

# --- Target Variable Encoding ---
le_persona = LabelEncoder()
le_session_pref = LabelEncoder()

features_df['persona_encoded'] = le_persona.fit_transform(features_df['persona'])
features_df['session_length_pref_encoded'] = le_session_pref.fit_transform(features_df['session_length_pref'])

# Separate features (X) and targets (y)
X = features_df.drop(['persona', 'session_length_pref', 'persona_encoded', 'session_length_pref_encoded'], axis=1)
y = features_df[['persona_encoded', 'session_length_pref_encoded']]

# Save processed data and encoders
X.to_csv(os.path.join(OUTPUT_DIR, 'features.csv'), index=False)
y.to_csv(os.path.join(OUTPUT_DIR, 'targets.csv'), index=False)

np.save(os.path.join(OUTPUT_DIR, 'persona_classes.npy'), le_persona.classes_)
np.save(os.path.join(OUTPUT_DIR, 'session_length_pref_classes.npy'), le_session_pref.classes_)
np.save(os.path.join(OUTPUT_DIR, 'topic_classes.npy'), mlb.classes_)


print("Data preprocessing and feature engineering complete.")
print(f"Features saved to {os.path.join(OUTPUT_DIR, 'features.csv')}")
print(f"Targets saved to {os.path.join(OUTPUT_DIR, 'targets.csv')}")
