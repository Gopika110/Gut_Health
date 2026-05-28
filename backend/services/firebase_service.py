import firebase_admin
from firebase_admin import credentials, firestore
import os
from dotenv import load_dotenv

load_dotenv()

# Initialize Firebase Admin
# Note: In a real production environment, you should provide the path to your service account key
# e.g., cred = credentials.Certificate("path/to/serviceAccountKey.json")
# For this demo, we assume the environment is set up or using default credentials.

try:
    if not firebase_admin._apps:
        cred = credentials.ApplicationDefault()
        firebase_admin.initialize_app(cred)
    db = firestore.client()
except Exception as e:
    print(f"Firebase Initialization Warning: {e}")
    # Fallback for local development without credentials
    db = None

def get_db():
    return db
