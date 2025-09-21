from flask import Blueprint, request, jsonify
from services.auth_service import auth_required
from services.trip_service import (
    create_trip, get_trip, update_trip, delete_trip, 
    get_user_trips, generate_itinerary, save_itinerary,
    book_itinerary
)

trip_bp = Blueprint('trip_bp', __name__)

@trip_bp.route('/', methods=['POST'])
@auth_required
def create_new_trip():
    user_id = request.user_id
    data = request.json
    result = create_trip(user_id, data)
    return jsonify(result)

@trip_bp.route('/', methods=['GET'])
@auth_required
def get_all_trips():
    user_id = request.user_id
    trips = get_user_trips(user_id)
    return jsonify(trips)

@trip_bp.route('/<trip_id>', methods=['GET'])
@auth_required
def get_trip_details(trip_id):
    user_id = request.user_id
    trip = get_trip(user_id, trip_id)
    return jsonify(trip)

@trip_bp.route('/<trip_id>', methods=['PUT'])
@auth_required
def update_trip_details(trip_id):
    user_id = request.user_id
    data = request.json
    result = update_trip(user_id, trip_id, data)
    return jsonify(result)

@trip_bp.route('/<trip_id>', methods=['DELETE'])
@auth_required
def delete_trip_details(trip_id):
    user_id = request.user_id
    result = delete_trip(user_id, trip_id)
    return jsonify(result)

@trip_bp.route('/<trip_id>/generate', methods=['POST'])
@auth_required
def generate_trip_itinerary(trip_id):
    user_id = request.user_id
    preferences = request.json
    itinerary = generate_itinerary(user_id, trip_id, preferences)
    return jsonify(itinerary)

@trip_bp.route('/<trip_id>/save', methods=['POST'])
@auth_required
def save_trip_itinerary(trip_id):
    user_id = request.user_id
    itinerary_data = request.json
    result = save_itinerary(user_id, trip_id, itinerary_data)
    return jsonify(result)

@trip_bp.route('/<trip_id>/book', methods=['POST'])
@auth_required
def book_trip_itinerary(trip_id):
    user_id = request.user_id
    booking_details = request.json
    result = book_itinerary(user_id, trip_id, booking_details)
    return jsonify(result)
