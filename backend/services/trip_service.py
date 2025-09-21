import os
import json
from datetime import datetime
import uuid
import firebase_admin
from firebase_admin import firestore
from utils.logger import logger
from services.ai_service import generate_recommendations, optimize_itinerary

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

# Trip Management Functions
def create_trip(user_id, trip_data):
    """Create a new trip in the database"""
    try:
        trip_id = str(uuid.uuid4())
        
        trip = {
            "id": trip_id,
            "user_id": user_id,
            "title": trip_data.get('title', 'Untitled Trip'),
            "destination": trip_data.get('destination', ''),
            "start_date": trip_data.get('start_date', ''),
            "end_date": trip_data.get('end_date', ''),
            "budget": trip_data.get('budget', 0),
            "travelers": trip_data.get('travelers', 1),
            "status": "planning",
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat()
        }
        
        if initialize_firestore():
            # In production, use Firestore
            trip_ref = db.collection('trips').document(trip_id)
            trip_ref.set(trip)
        
        return {
            "success": True,
            "trip_id": trip_id,
            "message": "Trip created successfully"
        }
    
    except Exception as e:
        logger.error(f"Error creating trip: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_trip(user_id, trip_id):
    """Get trip details from database"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return {
                "id": trip_id,
                "user_id": user_id,
                "title": "Weekend in Goa",
                "destination": "Goa, India",
                "start_date": "2023-08-15",
                "end_date": "2023-08-17",
                "budget": 25000,
                "travelers": 2,
                "status": "planning",
                "created_at": "2023-07-01T00:00:00Z",
                "updated_at": "2023-07-01T00:00:00Z"
            }
        
        # In production, use Firestore
        trip_ref = db.collection('trips').document(trip_id)
        trip_doc = trip_ref.get()
        
        if trip_doc.exists:
            trip_data = trip_doc.to_dict()
            # Verify the trip belongs to the user
            if trip_data['user_id'] == user_id:
                return trip_data
            else:
                return {"error": "Unauthorized access"}
        else:
            return {"error": "Trip not found"}
    
    except Exception as e:
        logger.error(f"Error getting trip: {str(e)}")
        return {"error": str(e)}

def update_trip(user_id, trip_id, trip_data):
    """Update trip details in database"""
    try:
        if not initialize_firestore():
            # Mock response for development
            return {
                "success": True,
                "message": "Trip updated successfully (mock)"
            }
        
        # In production, use Firestore
        trip_ref = db.collection('trips').document(trip_id)
        trip_doc = trip_ref.get()
        
        if not trip_doc.exists:
            return {
                "success": False,
                "error": "Trip not found"
            }
        
        current_trip = trip_doc.to_dict()
        if current_trip['user_id'] != user_id:
            return {
                "success": False,
                "error": "Unauthorized access"
            }
        
        # Update only allowed fields
        allowed_fields = ['title', 'destination', 'start_date', 'end_date', 'budget', 'travelers', 'status']
        update_data = {k: trip_data[k] for k in allowed_fields if k in trip_data}
        update_data['updated_at'] = datetime.now().isoformat()
        
        trip_ref.update(update_data)
        
        return {
            "success": True,
            "message": "Trip updated successfully"
        }
    
    except Exception as e:
        logger.error(f"Error updating trip: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def delete_trip(user_id, trip_id):
    """Delete a trip from database"""
    try:
        if not initialize_firestore():
            # Mock response for development
            return {
                "success": True,
                "message": "Trip deleted successfully (mock)"
            }
        
        # In production, use Firestore
        trip_ref = db.collection('trips').document(trip_id)
        trip_doc = trip_ref.get()
        
        if not trip_doc.exists:
            return {
                "success": False,
                "error": "Trip not found"
            }
        
        current_trip = trip_doc.to_dict()
        if current_trip['user_id'] != user_id:
            return {
                "success": False,
                "error": "Unauthorized access"
            }
        
        # Delete the trip and all related collections
        trip_ref.delete()
        
        # Delete itineraries
        itineraries = trip_ref.collection('itineraries').stream()
        for itinerary in itineraries:
            itinerary.reference.delete()
        
        return {
            "success": True,
            "message": "Trip deleted successfully"
        }
    
    except Exception as e:
        logger.error(f"Error deleting trip: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_user_trips(user_id):
    """Get all trips for a user"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return [
                {
                    "id": "trip1",
                    "title": "Weekend in Goa",
                    "destination": "Goa, India",
                    "start_date": "2023-08-15",
                    "end_date": "2023-08-17",
                    "status": "planning"
                },
                {
                    "id": "trip2",
                    "title": "Himalayan Adventure",
                    "destination": "Manali, India",
                    "start_date": "2023-09-10",
                    "end_date": "2023-09-17",
                    "status": "planning"
                }
            ]
        
        # In production, use Firestore
        trips_ref = db.collection('trips').where('user_id', '==', user_id)
        trips = []
        
        for trip in trips_ref.stream():
            trip_data = trip.to_dict()
            # Include only necessary fields for list view
            trips.append({
                "id": trip_data['id'],
                "title": trip_data['title'],
                "destination": trip_data['destination'],
                "start_date": trip_data['start_date'],
                "end_date": trip_data['end_date'],
                "status": trip_data['status']
            })
        
        return trips
    
    except Exception as e:
        logger.error(f"Error getting user trips: {str(e)}")
        return []

def generate_itinerary(user_id, trip_id, preferences):
    """Generate an AI-powered itinerary for a trip"""
    try:
        # Get trip details
        trip = get_trip(user_id, trip_id)
        if 'error' in trip:
            return {
                "success": False,
                "error": trip['error']
            }
        
        # Get user preferences
        from services.user_service import get_user_preferences
        user_prefs = get_user_preferences(user_id)
        
        # Combine trip details, user preferences, and current preferences
        combined_prefs = {
            **user_prefs,
            "destination": trip['destination'],
            "start_date": trip['start_date'],
            "end_date": trip['end_date'],
            "budget": trip['budget'],
            **preferences
        }
        
        # Generate recommendations using AI service
        recommendations = generate_recommendations(user_id, combined_prefs)
        
        if not recommendations['success']:
            return recommendations
        
        # Create a new itinerary
        itinerary_id = str(uuid.uuid4())
        itinerary = {
            "id": itinerary_id,
            "trip_id": trip_id,
            "user_id": user_id,
            "title": f"Itinerary for {trip['title']}",
            "created_at": datetime.now().isoformat(),
            "preferences": combined_prefs,
            "days": recommendations['data']['itinerary'],
            "is_booked": False,
            "is_finalized": False
        }
        
        if initialize_firestore():
            # Save to Firestore
            itinerary_ref = db.collection('trips').document(trip_id).collection('itineraries').document(itinerary_id)
            itinerary_ref.set(itinerary)
        
        return {
            "success": True,
            "itinerary_id": itinerary_id,
            "itinerary": itinerary
        }
    
    except Exception as e:
        logger.error(f"Error generating itinerary: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def save_itinerary(user_id, trip_id, itinerary_data):
    """Save or update an itinerary"""
    try:
        itinerary_id = itinerary_data.get('id', str(uuid.uuid4()))
        
        if initialize_firestore():
            # Check if trip exists and belongs to user
            trip_ref = db.collection('trips').document(trip_id)
            trip_doc = trip_ref.get()
            
            if not trip_doc.exists:
                return {
                    "success": False,
                    "error": "Trip not found"
                }
            
            trip = trip_doc.to_dict()
            if trip['user_id'] != user_id:
                return {
                    "success": False,
                    "error": "Unauthorized access"
                }
            
            # Update or create itinerary
            itinerary_ref = trip_ref.collection('itineraries').document(itinerary_id)
            
            # Set updated fields
            update_data = {
                "updated_at": datetime.now().isoformat(),
                "is_finalized": itinerary_data.get('is_finalized', False)
            }
            
            # If days are provided, update them
            if 'days' in itinerary_data:
                update_data['days'] = itinerary_data['days']
            
            # If title is provided, update it
            if 'title' in itinerary_data:
                update_data['title'] = itinerary_data['title']
            
            # Update or create
            if itinerary_ref.get().exists:
                itinerary_ref.update(update_data)
            else:
                # Create new itinerary
                new_itinerary = {
                    "id": itinerary_id,
                    "trip_id": trip_id,
                    "user_id": user_id,
                    "title": itinerary_data.get('title', f"Itinerary for {trip['title']}"),
                    "created_at": datetime.now().isoformat(),
                    "days": itinerary_data.get('days', []),
                    "is_booked": False,
                    "is_finalized": itinerary_data.get('is_finalized', False)
                }
                itinerary_ref.set(new_itinerary)
        
        return {
            "success": True,
            "itinerary_id": itinerary_id,
            "message": "Itinerary saved successfully"
        }
    
    except Exception as e:
        logger.error(f"Error saving itinerary: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def book_itinerary(user_id, trip_id, booking_details):
    """Book an itinerary through EMT inventory"""
    try:
        itinerary_id = booking_details.get('itinerary_id')
        payment_id = booking_details.get('payment_id')
        
        if not itinerary_id or not payment_id:
            return {
                "success": False,
                "error": "Missing itinerary_id or payment_id"
            }
        
        # Check payment status
        from services.payment_service import get_payment_status
        payment_status = get_payment_status(user_id, payment_id)
        
        if not payment_status['success'] or payment_status['data']['status'] != 'succeeded':
            return {
                "success": False,
                "error": "Payment not completed"
            }
        
        # In a real application, you would call the EMT booking API here
        # For the hackathon, we'll simulate a successful booking
        
        booking_reference = f"EMT-{uuid.uuid4().hex[:8].upper()}"
        
        if initialize_firestore():
            # Update itinerary status
            itinerary_ref = db.collection('trips').document(trip_id).collection('itineraries').document(itinerary_id)
            itinerary_ref.update({
                "is_booked": True,
                "booking_reference": booking_reference,
                "booking_date": datetime.now().isoformat(),
                "payment_id": payment_id
            })
            
            # Update trip status
            trip_ref = db.collection('trips').document(trip_id)
            trip_ref.update({
                "status": "booked"
            })
        
        return {
            "success": True,
            "booking_reference": booking_reference,
            "message": "Itinerary booked successfully"
        }
    
    except Exception as e:
        logger.error(f"Error booking itinerary: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }
