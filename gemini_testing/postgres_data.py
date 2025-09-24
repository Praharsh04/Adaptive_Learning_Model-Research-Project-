import psycopg2
import pandas as pd
from sqlalchemy import create_engine
import urllib.parse

dbname="psychometry"
user="postgres"
password="Praharsh@2004"
host="localhost"
port="5432"

password_encoded = urllib.parse.quote_plus(password)

engine = create_engine(f"postgresql+psycopg2://{user}:{password_encoded}@{host}:{port}/{dbname}")

def fetch_data(individual_id):
    query = "SELECT * FROM psychometry_data WHERE ID=%s;"

    df= pd.read_sql(query, engine, params=(individual_id,))

    psychometry_json = df.to_json(orient="records", indent=2)
    return psychometry_json

def career_choice(id):
    query = "SELECT career_choice FROM psychometry_data WHERE ID=%s"

    df= pd.read_sql(query, engine, params=(id,))

    return df

print(fetch_data(2))
print(career_choice(2))
