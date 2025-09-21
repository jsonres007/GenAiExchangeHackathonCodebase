from flask import Blueprint, request, jsonify
from services.auth_service import auth_required
from services.user_service import create_user, get_user_profile, update_user_profile, get_user_preferences

user_bp = Blueprint('user_bp', __name__)

@user_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    result = create_user(data)
    return jsonify(result)

@user_bp.route('/profile', methods=['GET'])
@auth_required
def get_profile():
    user_id = request.user_id
    profile = get_user_profile(user_id)
    return jsonify(profile)

@user_bp.route('/profile', methods=['PUT'])
@auth_required
def update_profile():
    user_id = request.user_id
    data = request.json
    result = update_user_profile(user_id, data)
    return jsonify(result)

@user_bp.route('/preferences', methods=['GET'])
@auth_required
def get_preferences():
    user_id = request.user_id
    preferences = get_user_preferences(user_id)
    return jsonify(preferences)

@user_bp.route('/preferences', methods=['PUT'])
@auth_required
def update_preferences():
    user_id = request.user_id
    data = request.json
    from services.user_service import update_user_preferences
    result = update_user_preferences(user_id, data)
    return jsonify(result)
