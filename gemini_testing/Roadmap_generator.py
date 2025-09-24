import json
import psycopg2
import pandas as pd
import os
from datetime import datetime
import google.generativeai as genai
from postgres_data import career_choice
from sqlalchemy import create_engine
from urllib.parse import quote_plus

import logging
import os

# Suppress gRPC verbose warnings
os.environ["GRPC_VERBOSITY"] = "ERROR"
os.environ["GRPC_TRACE"] = ""
logging.getLogger("grpc").setLevel(logging.ERROR)

# --------------------------------------------------------------------------
# Database Connection
# --------------------------------------------------------------------------
def connect_to_db(host, port, dbname, user, password):
    """
    Establishes a connection to the PostgreSQL database.

    Args:
        host (str): The database host.
        port (str): The database port.
        dbname (str): The database name.
        user (str): The database username.
        password (str): The database password.

    Returns:
        psycopg2.connection: A connection object or None if connection fails.
    """
    try:
        safe_pass = quote_plus(password)
        db_uri = f"postgresql+psycopg2://{user}:{safe_pass}@{host}:{port}/{dbname}"
        engine = create_engine(db_uri)
        with engine.connect() as connection :
            print("Database connection successful.")
        return engine
    except Exception as e:
        print(f"Error connecting to the database or creating engine: {e}")
        return None

# --------------------------------------------------------------------------
# Data Fetching
# --------------------------------------------------------------------------

def get_psychometry_data(connection, individual_id):
    """
    Fetches psychometry data and career choice for a given individual.

    Args:
        connection (psycopg2.connection): The database connection object.
        individual_id (int): The ID of the individual to fetch data for.

    Returns:
        pandas.DataFrame: A DataFrame containing the individual's data, 
                          or None if data is not found or an error occurs.
    """
    # This is a placeholder query. You will need to modify it to match your
    # database schema (table and column names).
    query = """
    SELECT * 
    FROM psychometry_data 
    WHERE ID = %s;
    """
    try:
        # Use pandas to execute the query and load data into a DataFrame
        df = pd.read_sql_query(query, connection, params=(individual_id,))
        if df.empty:
            print(f"No data found for individual ID: {individual_id}")
            return None
        print("Psychometry data fetched successfully.")
        return df
    except (Exception, psycopg2.Error) as e:
        print(f"Error fetching data: {e}")
        return None

# --------------------------------------------------------------------------
# Roadmap Generation
# --------------------------------------------------------------------------

def generate_career_roadmap(career_choice, psychometry_data):
    """
    Generates a structured learning roadmap for a given career choice using the Gemini-2.5-Flash model.

    Args:
        career_choice (str): The target career (e.g., 'AI Scientist').
        psychometry_data (pd.DataFrame): The individual's psychometry data.

    Returns:
        dict: A dictionary representing the structured roadmap in JSON format.
    """
    print(f"Generating roadmap for career: {career_choice} using Gemini-2.5-Flash...")

    # --- Configure Gemini API (Replace with your actual API key) ---
    # You need to install the google-generativeai library: pip install google-generativeai
    # import google.generativeai as genai
    # genai.configure(api_key="YOUR_GEMINI_API_KEY")
    # model = genai.GenerativeModel('gemini-2.5-flash')

    # For demonstration, we'll simulate the API call.
    # In a real scenario, uncomment the above lines and make the actual API call.

    # Construct the prompt for the Gemini model
    # This prompt is based on the "Powerful & Detailed" prompt you provided earlier.
    prompt = f"""You are an expert career counselor and learning strategist with deep expertise in psychometric analysis, skill development, and career planning. Your role is to create highly personalized, data-driven learning roadmaps.

## Input Data:
**Individual's Psychometric Profile:**
{psychometry_data.to_json(orient='records', indent=2)}

**Target Career:** {career_choice}

## Your Analysis Framework:

### Phase 1: Psychometric Analysis
1. **Personality-Career Alignment Assessment:**
- Evaluate how well the individual's personality traits align with the chosen career
- Identify natural strengths that support this career path
- Highlight potential challenges or areas requiring development
- Rate overall career-personality fit (1-10 scale)

2. **Learning Style Analysis:**
- Determine optimal learning approaches based on psychological profile
- Identify preferred learning modalities (visual, auditory, kinesthetic, reading/writing)
- Suggest study techniques and resource types

### Phase 2: Roadmap Generation
Create a comprehensive, personalized learning roadmap with the following specifications:

**Roadmap Requirements:**
- **Timeline:** 12-24 months with quarterly milestones
- **Difficulty Progression:** Beginner → Intermediate → Advanced
- **Skill Categories:** Technical skills, soft skills, industry knowledge, certifications
- **Learning Resources:** Mix of theoretical and practical components
- **Assessment Methods:** How to measure progress at each stage

**Milestone Structure:**
- Each milestone should represent 2-4 weeks of focused learning
- Sub-milestones should be achievable in 2-5 days each
- Include estimated time commitment (hours per week)
- Specify prerequisites and dependencies
- Suggest practical projects or applications

### Phase 3: Personalization & Adaptations
- Account for personality-based learning preferences
- Address potential weaknesses identified in psychometric data
- Leverage natural strengths for accelerated learning
- Include recommendations for overcoming psychological barriers

## Output Format:

Provide your response in the following JSON structure:
```json
{{
  "analysis": {{
    "career_alignment_score": 8.5,
    "personality_strengths": ["List 3-5 key strengths"],
    "potential_challenges": ["List 2-4 potential obstacles"],
    "learning_style_recommendations": ["Specific learning approaches"],
    "psychological_considerations": "Key insights from psychometric data"
  }},
  "roadmap": {{
    "career": "{career_choice}",
    "total_duration": "18 months",
    "time_commitment": "15-20 hours per week",
    "phases": [
      {{
        "phase": "Foundation Building",
        "duration": "Months 1-3",
        "focus": "Core fundamentals and basic skills",
        "milestones": [
          {{
            "milestone": "Programming Fundamentals",
            "duration": "4 weeks",
            "difficulty": "Beginner",
            "time_per_week": "12-15 hours",
            "sub_milestones": [
              {{
                "topic": "Python Syntax & Variables",
                "duration": "3 days",
                "resources": ["Interactive coding platforms", "Video tutorials"],
                "assessment": "Complete 20 coding exercises"
              }},
              {{
                "topic": "Control Structures & Functions",
                "duration": "4 days", 
                "resources": ["Hands-on projects", "Peer programming"],
                "assessment": "Build 3 small programs"
              }}
            ],
            "practical_project": "Create a personal finance calculator",
            "success_criteria": ["Can write clean, documented code", "Understands debugging basics"]
          }}
        ]
      }}
    ]
  }},
  "personalized_recommendations": {{
    "study_schedule": "Tailored weekly schedule based on personality",
    "resource_preferences": ["Recommended learning platforms and materials"],
    "motivation_strategies": ["Techniques to maintain engagement"],
    "potential_obstacles": ["Strategies to overcome identified challenges"],
    "networking_advice": ["Industry connections and community involvement"],
    "alternative_paths": ["Backup options if primary path needs adjustment"]
  }},
  "success_metrics": {{
    "quarterly_checkpoints": ["Specific goals for months 3, 6, 9, 12"],
    "skill_assessments": ["Methods to evaluate progress"],
    "portfolio_requirements": ["Projects to showcase learning"],
    "industry_benchmarks": ["Standards to measure against"]
  }}
}}
```"""

    try:
        # --- Simulate Gemini API call ---
        # In a real application, you would uncomment and use the following:
        # response = model.generate_content(prompt)
        # raw_json_output = response.text

        # In a real application, uncomment the following lines to use the Gemini API:
        genai.configure(api_key=os.environ.get("GEMINI_API_KEY", "AIzaSyB32ozVZ6RN23-X8w8ug5MxsLcEy8CVt4c")) # Consider using environment variables for API keys
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)
        raw_json_output = response.text

        # Extract JSON string from the triple backticks
        json_start = raw_json_output.find("```json")
        json_end = raw_json_output.rfind("```")

        if json_start != -1 and json_end != -1:
            json_string = raw_json_output[json_start + len("```json"):json_end].strip()
            roadmap = json.loads(json_string)
            print("Roadmap generated successfully by Gemini-2.5-Flash.")
            return roadmap
        else:
            print("Error: Could not extract JSON from Gemini's response.")
            print(f"Raw response: {raw_json_output}")
            return {"career": career_choice, "error": "Failed to parse Gemini response."}

    except Exception as e:
        print(f"Error generating roadmap with Gemini-2.5-Flash: {e}")
        return {"career": career_choice, "error": str(e)}

# --------------------------------------------------------------------------
# Main Execution Block
# --------------------------------------------------------------------------

if __name__ == "__main__":
    # --- 1. Database Configuration (Replace with your credentials) ---
    DB_HOST = os.environ.get("DB_HOST", "localhost") # Consider using environment variables
    DB_PORT = os.environ.get("DB_PORT", "5432")
    DB_NAME = os.environ.get("DB_NAME", "psychometry")
    DB_USER = os.environ.get("DB_USER", "postgres")
    DB_PASS = os.environ.get("DB_PASS", "Praharsh@2004")  # Fixed: removed extra quote and parenthesis

    # --- 2. Connect to the database ---
    db_connection = connect_to_db(DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS)

    if db_connection:
        # --- 3. Fetch Data for an Individual (Example) ---
        # Replace '123' with the actual ID you want to process.
        # The career choice might come from this data.
        INDIVIDUAL_ID = input("enter user id: ")
        data = get_psychometry_data(db_connection, INDIVIDUAL_ID)
        career_choice = career_choice(INDIVIDUAL_ID)
        

        if data is not None:
            # Assuming the career choice is in a column named 'career_choice'
            # Modify this as per your schema.
            try:
                # Using .iloc[0] to get the value from the first row
                career = career_choice 
                
                # --- 4. Generate the Roadmap ---
                career_roadmap = generate_career_roadmap(career, data)

                # --- 5. Save Roadmap to User-Specific JSON File ---
                users_folder = "users"
                os.makedirs(users_folder, exist_ok=True)
                user_roadmap_file = os.path.join(users_folder, f"{INDIVIDUAL_ID}.json")

                # Prepare the new roadmap entry
                current_timestamp = datetime.now().isoformat()
                roadmap_entry = {
                    "_context": f"Roadmap for {career} based on psychometry data for user {INDIVIDUAL_ID}",
                    "timestamp": current_timestamp,
                    "roadmap_details": career_roadmap # The actual roadmap generated by Gemini
                }

                user_data = {}
                if os.path.exists(user_roadmap_file):
                    with open(user_roadmap_file, 'r') as f:
                        try:
                            user_data = json.load(f)
                        except json.JSONDecodeError:
                            print(f"Warning: Existing file {user_roadmap_file} is not valid JSON. Overwriting.")
                            user_data = {} # Start fresh if file is corrupted

                if str(INDIVIDUAL_ID) not in user_data:
                    user_data[str(INDIVIDUAL_ID)] = []
                
                user_data[str(INDIVIDUAL_ID)].append(roadmap_entry)

                with open(user_roadmap_file, 'w') as f:
                    json.dump(user_data, f, indent=4)
                
                print(f"\nRoadmap for user {INDIVIDUAL_ID} saved/appended to {user_roadmap_file}")

            except (KeyError, IndexError) as e:
                print(f"Could not find 'career_choice' column or data for the individual. Error: {e}")

        # --- 6. Close the database connection ---
        db_connection.close()
        print("\nDatabase connection closed.")