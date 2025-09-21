from flask import Blueprint, request, jsonify
from services.auth_service import auth_required
from services.ai_service import (
    generate_recommendations, get_destination_insights,
    get_weather_forecast, get_local_events,
    optimize_itinerary, translate_content
)

ai_bp = Blueprint('ai_bp', __name__)

@ai_bp.route('/recommendations', methods=['POST'])
@auth_required
def get_recommendations():
    user_id = request.user_id
    preferences = request.json
    recommendations = generate_recommendations(user_id, preferences)
    return jsonify(recommendations)

@ai_bp.route('/destinations/<destination_id>/insights', methods=['GET'])
@auth_required
def destination_insights(destination_id):
    insights = get_destination_insights(destination_id)
    return jsonify(insights)

@ai_bp.route('/weather', methods=['GET'])
def weather_forecast():
    location = request.args.get('location')
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    forecast = get_weather_forecast(location, start_date, end_date)
    return jsonify(forecast)

@ai_bp.route('/events', methods=['GET'])
def local_events():
    location = request.args.get('location')
    start_date = request.args.get('start_date')
    end_date = request.args.get('end_date')
    category = request.args.get('category', None)
    events = get_local_events(location, start_date, end_date, category)
    return jsonify(events)

@ai_bp.route('/optimize', methods=['POST'])
@auth_required
def optimize_trip():
    itinerary = request.json.get('itinerary')
    constraints = request.json.get('constraints')
    optimized = optimize_itinerary(itinerary, constraints)
    return jsonify(optimized)

@ai_bp.route('/translate', methods=['POST'])
def translate():
    text = request.json.get('text')
    source_lang = request.json.get('source_lang', 'auto')
    target_lang = request.json.get('target_lang')
    translated = translate_content(text, source_lang, target_lang)
    return jsonify(translated)
