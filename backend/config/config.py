import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# API Keys and Credentials
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
FIREBASE_CREDENTIALS_PATH = os.environ.get("FIREBASE_CREDENTIALS_PATH", "./config/firebase-credentials.json")
STRIPE_API_KEY = os.environ.get("STRIPE_API_KEY")
WEATHER_API_KEY = os.environ.get("WEATHER_API_KEY")
EVENTS_API_KEY = os.environ.get("EVENTS_API_KEY")

# Google Maps API
GOOGLE_MAPS_API_KEY = os.environ.get("GOOGLE_MAPS_API_KEY")

# EMT Booking API
EMT_API_KEY = os.environ.get("EMT_API_KEY")
EMT_API_URL = os.environ.get("EMT_API_URL", "https://api.emt.example.com/v1")

# Application Settings
DEBUG = os.environ.get("DEBUG", "True").lower() == "true"
PORT = int(os.environ.get("PORT", 5000))
HOST = os.environ.get("HOST", "0.0.0.0")

# CORS Settings
CORS_ORIGINS = os.environ.get("CORS_ORIGINS", "*").split(",")

# Database Settings
FIRESTORE_COLLECTION_USERS = "users"
FIRESTORE_COLLECTION_TRIPS = "trips"
FIRESTORE_COLLECTION_PAYMENTS = "payments"
