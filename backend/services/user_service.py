import os
import json
from datetime import datetime
import firebase_admin
from firebase_admin import firestore
from utils.logger import logger

# Initialize Firestore DB
db = None

def initialize_firestore():
    global db
    try:
        if firebase_admin._apps:
            db = firestore.client()
            return True
        return False
    except Exception as e:
        logger.error(f"Firestore initialization error: {str(e)}")
        return False

# User Management Functions
def create_user(user_data):
    """Create a new user profile in the database"""
    try:
        if not initialize_firestore():
            # Mock database for development
            return {
                "success": True,
                "user_id": "test_user_id",
                "message": "User created successfully (mock)"
            }
        
        # In production, use Firestore
        user_ref = db.collection('users').document(user_data['uid'])
        
        user_profile = {
            "uid": user_data['uid'],
            "email": user_data.get('email', ''),
            "display_name": user_data.get('display_name', ''),
            "created_at": datetime.now(),
            "updated_at": datetime.now()
        }
        
        # Initial preferences
        user_preferences = {
            "interests": user_data.get('interests', []),
            "accommodation_type": user_data.get('accommodation_type', 'Any'),
            "budget_range": user_data.get('budget_range', 'Medium'),
            "transportation_preferences": user_data.get('transportation_preferences', []),
            "dietary_restrictions": user_data.get('dietary_restrictions', []),
            "activity_level": user_data.get('activity_level', 'Moderate'),
            "language": user_data.get('language', 'en')
        }
        
        # Save to Firestore
        user_ref.set(user_profile)
        user_ref.collection('preferences').document('default').set(user_preferences)
        
        return {
            "success": True,
            "user_id": user_data['uid'],
            "message": "User created successfully"
        }
    
    except Exception as e:
        logger.error(f"Error creating user: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_user_profile(user_id):
    """Get user profile from database"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return {
                "uid": user_id,
                "email": "test@example.com",
                "display_name": "Test User",
                "created_at": "2023-07-01T00:00:00Z",
                "updated_at": "2023-07-01T00:00:00Z"
            }
        
        # In production, use Firestore
        user_ref = db.collection('users').document(user_id)
        user_doc = user_ref.get()
        
        if user_doc.exists:
            return user_doc.to_dict()
        else:
            return None
    
    except Exception as e:
        logger.error(f"Error getting user profile: {str(e)}")
        return None

def update_user_profile(user_id, profile_data):
    """Update user profile in database"""
    try:
        if not initialize_firestore():
            # Mock response for development
            return {
                "success": True,
                "message": "Profile updated successfully (mock)"
            }
        
        # In production, use Firestore
        user_ref = db.collection('users').document(user_id)
        
        # Update only allowed fields
        allowed_fields = ['display_name', 'phone_number', 'profile_picture']
        update_data = {k: profile_data[k] for k in allowed_fields if k in profile_data}
        update_data['updated_at'] = datetime.now()
        
        user_ref.update(update_data)
        
        return {
            "success": True,
            "message": "Profile updated successfully"
        }
    
    except Exception as e:
        logger.error(f"Error updating user profile: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_user_preferences(user_id):
    """Get user preferences from database"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return {
                "interests": ["culture", "food", "nature"],
                "accommodation_type": "Hotel",
                "budget_range": "Medium",
                "transportation_preferences": ["public", "walking"],
                "dietary_restrictions": [],
                "activity_level": "Moderate",
                "language": "en"
            }
        
        # In production, use Firestore
        pref_ref = db.collection('users').document(user_id).collection('preferences').document('default')
        pref_doc = pref_ref.get()
        
        if pref_doc.exists:
            return pref_doc.to_dict()
        else:
            return {}
    
    except Exception as e:
        logger.error(f"Error getting user preferences: {str(e)}")
        return {}

def update_user_preferences(user_id, preferences):
    """Update user preferences in database"""
    try:
        if not initialize_firestore():
            # Mock response for development
            return {
                "success": True,
                "message": "Preferences updated successfully (mock)"
            }
        
        # In production, use Firestore
        pref_ref = db.collection('users').document(user_id).collection('preferences').document('default')
        
        # Update preferences
        pref_ref.update(preferences)
        
        return {
            "success": True,
            "message": "Preferences updated successfully"
        }
    
    except Exception as e:
        logger.error(f"Error updating user preferences: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }
