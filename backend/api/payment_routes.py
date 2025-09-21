from flask import Blueprint, request, jsonify
from services.auth_service import auth_required
from services.payment_service import (
    create_payment_intent, confirm_payment,
    get_payment_status, get_payment_history
)

payment_bp = Blueprint('payment_bp', __name__)

@payment_bp.route('/intent', methods=['POST'])
@auth_required
def create_intent():
    user_id = request.user_id
    data = request.json
    result = create_payment_intent(user_id, data)
    return jsonify(result)

@payment_bp.route('/confirm', methods=['POST'])
@auth_required
def confirm():
    user_id = request.user_id
    data = request.json
    result = confirm_payment(user_id, data)
    return jsonify(result)

@payment_bp.route('/<payment_id>/status', methods=['GET'])
@auth_required
def payment_status(payment_id):
    user_id = request.user_id
    status = get_payment_status(user_id, payment_id)
    return jsonify(status)

@payment_bp.route('/history', methods=['GET'])
@auth_required
def payment_history():
    user_id = request.user_id
    history = get_payment_history(user_id)
    return jsonify(history)

@payment_bp.route('/webhook', methods=['POST'])
def payment_webhook():
    # Stripe webhook handler
    from services.payment_service import handle_webhook
    event = request.json
    result = handle_webhook(event)
    return jsonify(result)
