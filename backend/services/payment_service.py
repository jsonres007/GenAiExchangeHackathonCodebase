import os
import json
from datetime import datetime
import uuid
import stripe
import firebase_admin
from firebase_admin import firestore
from utils.logger import logger

# Initialize Stripe
STRIPE_API_KEY = os.environ.get("STRIPE_API_KEY", "sk_test_your_test_key")
stripe.api_key = STRIPE_API_KEY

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

# Payment Processing Functions
def create_payment_intent(user_id, payment_data):
    """Create a payment intent with Stripe"""
    try:
        amount = payment_data.get('amount')
        currency = payment_data.get('currency', 'inr')
        trip_id = payment_data.get('trip_id')
        itinerary_id = payment_data.get('itinerary_id')
        
        if not amount or not trip_id or not itinerary_id:
            return {
                "success": False,
                "error": "Missing required payment information"
            }
        
        # In a real application, you would create a Stripe payment intent
        # For the hackathon, we'll simulate it
        
        payment_id = f"pi_{uuid.uuid4().hex}"
        client_secret = f"cs_{uuid.uuid4().hex}"
        
        # Save payment information
        payment_info = {
            "id": payment_id,
            "user_id": user_id,
            "trip_id": trip_id,
            "itinerary_id": itinerary_id,
            "amount": amount,
            "currency": currency,
            "status": "created",
            "created_at": datetime.now().isoformat()
        }
        
        if initialize_firestore():
            db.collection('payments').document(payment_id).set(payment_info)
        
        return {
            "success": True,
            "payment_id": payment_id,
            "client_secret": client_secret,
            "amount": amount,
            "currency": currency
        }
    
    except Exception as e:
        logger.error(f"Error creating payment intent: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def confirm_payment(user_id, payment_data):
    """Confirm a payment with Stripe"""
    try:
        payment_id = payment_data.get('payment_id')
        payment_method = payment_data.get('payment_method')
        
        if not payment_id or not payment_method:
            return {
                "success": False,
                "error": "Missing payment_id or payment_method"
            }
        
        # In a real application, you would confirm the payment with Stripe
        # For the hackathon, we'll simulate a successful payment
        
        if initialize_firestore():
            # Update payment status
            payment_ref = db.collection('payments').document(payment_id)
            payment_doc = payment_ref.get()
            
            if not payment_doc.exists:
                return {
                    "success": False,
                    "error": "Payment not found"
                }
            
            payment_info = payment_doc.to_dict()
            
            # Verify the payment belongs to the user
            if payment_info['user_id'] != user_id:
                return {
                    "success": False,
                    "error": "Unauthorized access"
                }
            
            # Update payment status
            payment_ref.update({
                "status": "succeeded",
                "payment_method": payment_method,
                "updated_at": datetime.now().isoformat()
            })
        
        return {
            "success": True,
            "payment_id": payment_id,
            "status": "succeeded",
            "message": "Payment confirmed successfully"
        }
    
    except Exception as e:
        logger.error(f"Error confirming payment: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_payment_status(user_id, payment_id):
    """Get the status of a payment"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return {
                "success": True,
                "data": {
                    "id": payment_id,
                    "status": "succeeded",
                    "amount": 25000,
                    "currency": "inr",
                    "created_at": "2023-07-01T00:00:00Z"
                }
            }
        
        # In production, use Firestore
        payment_ref = db.collection('payments').document(payment_id)
        payment_doc = payment_ref.get()
        
        if not payment_doc.exists:
            return {
                "success": False,
                "error": "Payment not found"
            }
        
        payment_info = payment_doc.to_dict()
        
        # Verify the payment belongs to the user
        if payment_info['user_id'] != user_id:
            return {
                "success": False,
                "error": "Unauthorized access"
            }
        
        return {
            "success": True,
            "data": payment_info
        }
    
    except Exception as e:
        logger.error(f"Error getting payment status: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def get_payment_history(user_id):
    """Get payment history for a user"""
    try:
        if not initialize_firestore():
            # Mock data for development
            return {
                "success": True,
                "data": [
                    {
                        "id": "pi_mock1",
                        "trip_id": "trip1",
                        "amount": 25000,
                        "currency": "inr",
                        "status": "succeeded",
                        "created_at": "2023-07-01T00:00:00Z"
                    }
                ]
            }
        
        # In production, use Firestore
        payments_ref = db.collection('payments').where('user_id', '==', user_id)
        payments = []
        
        for payment in payments_ref.stream():
            payment_data = payment.to_dict()
            payments.append({
                "id": payment_data['id'],
                "trip_id": payment_data['trip_id'],
                "amount": payment_data['amount'],
                "currency": payment_data['currency'],
                "status": payment_data['status'],
                "created_at": payment_data['created_at']
            })
        
        return {
            "success": True,
            "data": payments
        }
    
    except Exception as e:
        logger.error(f"Error getting payment history: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def handle_webhook(event):
    """Handle Stripe webhook events"""
    try:
        event_type = event.get('type')
        
        if event_type == 'payment_intent.succeeded':
            payment_intent = event.get('data', {}).get('object', {})
            payment_id = payment_intent.get('id')
            
            if initialize_firestore() and payment_id:
                # Update payment status in database
                payment_ref = db.collection('payments').document(payment_id)
                payment_ref.update({
                    "status": "succeeded",
                    "updated_at": datetime.now().isoformat()
                })
        
        return {
            "success": True,
            "message": f"Webhook processed: {event_type}"
        }
    
    except Exception as e:
        logger.error(f"Error handling webhook: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }
