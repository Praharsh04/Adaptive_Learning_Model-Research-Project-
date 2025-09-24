#import os # for storing the api key safely we save it in a .env file that is not pushed to the github
#from dotenv import load_dotenv
from google import genai

#load_dotenv()

#api_key = os.getenv("GOOGLE_GENAI_API_KEY") #to get the api key stored inthe .env flie

client = genai.Client(api_key="AIzaSyB32ozVZ6RN23-X8w8ug5MxsLcEy8CVt4c") # Initialize the genai client

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Give me a dark humoured joke which will make me cry out in laughter"
)

print(response.text)
