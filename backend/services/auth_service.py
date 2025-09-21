import os
import firebase_admin
from firebase_admin import auth, credentials
from functools import wraps
from flask import request, jsonify

# Initialize Firebase Admin
cred_path = os.environ.get('FIREBASE_CREDENTIALS_PATH', './config/firebase-credentials.json')

# This will be initialized when the actual credentials file is available
firebase_app = None

def initialize_firebase():
    global firebase_app
    try:
        if not firebase_admin._apps:
            cred = credentials.Certificate(cred_path)
            firebase_app = firebase_admin.initialize_app(cred)
    except Exception as e:
        print(f"Firebase initialization error: {e}")
        # For development, we'll continue without Firebase
        pass

# Decorator for routes that require authentication
def auth_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        # Get the authorization header
        auth_header = request.headers.get('Authorization')
        
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'Unauthorized - No valid token provided'}), 401
        
        token = auth_header.split('Bearer ')[1]
        
        try:
            # Verify the token with Firebase
            if firebase_app:
                decoded_token = auth.verify_id_token(token)
                request.user_id = decoded_token['uid']
            else:
                # For development without Firebase
                # WARNING: Remove this in production
                request.user_id = "test_user_id"
                
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({'error': f'Unauthorized - {str(e)}'}), 401
    
    return decorated_function

# Function to verify user token
def verify_token(token):
    try:
        if firebase_app:
            decoded_token = auth.verify_id_token(token)
            return decoded_token
        else:
            # For development without Firebase
            return {"uid": "test_user_id"}
    except Exception as e:
        print(f"Token verification error: {e}")
        return None
