import os
import json
from datetime import datetime, timedelta
from utils.logger import logger

# Mock API keys
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "mock-key")
WEATHER_API_KEY = os.environ.get("WEATHER_API_KEY", "mock-key")
EVENTS_API_KEY = os.environ.get("EVENTS_API_KEY", "mock-key")

# API URLs
WEATHER_API_URL = "https://api.weatherapi.com/v1/forecast.json"
EVENTS_API_URL = "https://app.ticketmaster.com/discovery/v2/events.json"

def generate_recommendations(user_id, preferences):
    """
    Generate personalized travel recommendations based on user preferences
    using mock data for deployment
    """
    try:
        # Mock data for deployment
        destination = preferences.get('destination', 'Unknown')
        start_date = preferences.get('start_date', '2023-07-15')
        end_date = preferences.get('end_date', '2023-07-20')
        
        # Generate mock itinerary
        days = []
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")
        delta = (end - start).days + 1
        
        for i in range(delta):
            current_date = start + timedelta(days=i)
            day_num = i + 1
            
            day = {
                "day_number": str(day_num),
                "title": f"Day {day_num} in {destination}",
                "activities": {
                    "morning": [
                        {
                            "name": "Breakfast",
                            "description": "Enjoy local breakfast at hotel"
                        },
                        {
                            "name": "Sightseeing",
                            "description": "Visit popular attractions"
                        }
                    ],
                    "afternoon": [
                        {
                            "name": "Lunch",
                            "description": "Try local cuisine at recommended restaurant"
                        },
                        {
                            "name": "Activities",
                            "description": "Participate in local activities"
                        }
                    ],
                    "evening": [
                        {
                            "name": "Dinner",
                            "description": "Enjoy dinner at popular spot"
                        },
                        {
                            "name": "Entertainment",
                            "description": "Experience local nightlife"
                        }
                    ]
                }
            }
            days.append(day)
        
        recommendations = {
            "itinerary": days,
            "generated_at": datetime.now().isoformat(),
            "destination": destination,
            "date_range": {
                "start": start_date,
                "end": end_date
            },
            "budget": preferences.get('budget')
        }
        
        return {"success": True, "data": recommendations}
    
    except Exception as e:
        logger.error(f"Error generating recommendations: {str(e)}")
        return {"success": False, "error": str(e)}


def optimize_itinerary(itinerary, constraints):
    """Optimize an itinerary based on constraints like time, budget, etc."""
    try:
        # Return the same itinerary for mock deployment
        optimized = itinerary.copy() if itinerary else []
        
        return {
            "success": True,
            "data": {
                "original": itinerary,
                "optimized": optimized,
                "optimization_metrics": {
                    "travel_time_saved": "45 minutes",
                    "cost_saved": "₹1200",
                    "optimization_score": 85
                }
            }
        }
    
    except Exception as e:
        logger.error(f"Error optimizing itinerary: {str(e)}")
        return {"success": False, "error": str(e)}


def get_destination_insights(destination_id):
    """Get detailed insights about a destination"""
    try:
        # Mock data for deployment
        insights = {
            "destination_id": destination_id,
            "local_customs": [
                "Remove shoes before entering homes and temples",
                "Greet with folded hands saying 'Namaste'",
                "Dress modestly when visiting religious sites"
            ],
            "best_times_to_visit": {
                "peak_season": "October to March",
                "off_season": "April to June",
                "monsoon": "July to September"
            },
            "safety_tips": [
                "Keep valuables secure and be aware of your surroundings",
                "Use registered taxis or ride-sharing services",
                "Drink bottled water and be cautious with street food"
            ],
            "local_phrases": [
                {"phrase": "Namaste", "meaning": "Hello/Goodbye"},
                {"phrase": "Dhanyavaad", "meaning": "Thank you"},
                {"phrase": "Kitna hai?", "meaning": "How much is it?"}
            ]
        }
        
        return {"success": True, "data": insights}
    
    except Exception as e:
        logger.error(f"Error getting destination insights: {str(e)}")
        return {"success": False, "error": str(e)}


def get_weather_forecast(location, start_date, end_date):
    """Get weather forecast for a location and date range"""
    try:
        # Mock data for deployment
        forecast_days = []
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")
        delta = (end - start).days + 1
        
        for i in range(delta):
            current_date = start + timedelta(days=i)
            forecast_days.append({
                "date": current_date.strftime("%Y-%m-%d"),
                "condition": "Sunny",
                "temperature": {
                    "min": 22,
                    "max": 30
                },
                "precipitation_chance": 10,
                "humidity": 65
            })
        
        return {
            "success": True,
            "data": {
                "location": location,
                "forecast": forecast_days
            }
        }
    
    except Exception as e:
        logger.error(f"Error getting weather forecast: {str(e)}")
        return {"success": False, "error": str(e)}


def get_local_events(location, start_date, end_date, category=None):
    """Get local events for a location and date range"""
    try:
        # Mock data for deployment
        events = [
            {
                "id": "evt001",
                "name": "Local Food Festival",
                "description": "Experience the best local cuisine",
                "category": "Food & Drink",
                "date": "2023-07-15",
                "time": "12:00 PM - 10:00 PM",
                "location": {
                    "name": "City Center Park",
                    "address": "123 Main St",
                    "coordinates": {
                        "lat": 28.6139,
                        "lng": 77.2090
                    }
                },
                "price": "Free entry",
                "image_url": "https://example.com/food-festival.jpg"
            },
            {
                "id": "evt002",
                "name": "Traditional Dance Performance",
                "description": "Classical dance forms of India",
                "category": "Arts & Culture",
                "date": "2023-07-16",
                "time": "6:00 PM - 8:00 PM",
                "location": {
                    "name": "Cultural Center",
                    "address": "45 Heritage Road",
                    "coordinates": {
                        "lat": 28.6129,
                        "lng": 77.2295
                    }
                },
                "price": "₹500",
                "image_url": "https://example.com/dance-performance.jpg"
            }
        ]
        
        # Filter by category if provided
        if category:
            events = [event for event in events if event["category"].lower() == category.lower()]
        
        return {
            "success": True,
            "data": {
                "location": location,
                "date_range": {
                    "start": start_date,
                    "end": end_date
                },
                "events": events
            }
        }
    
    except Exception as e:
        logger.error(f"Error getting local events: {str(e)}")
        return {"success": False, "error": str(e)}


def translate_content(text, source_lang="auto", target_lang="en"):
    """Translate content using mock translation"""
    try:
        # Mock data for deployment
        translated = text
        if target_lang == "hi" and source_lang == "en":
            # Mock Hindi translation
            translated = "हिंदी अनुवाद"
        elif target_lang == "en" and source_lang == "hi":
            # Mock English translation
            translated = "English translation"
        
        return {
            "success": True,
            "data": {
                "original_text": text,
                "translated_text": translated,
                "source_language": source_lang,
                "target_language": target_lang
            }
        }
    
    except Exception as e:
        logger.error(f"Error translating content: {str(e)}")
        return {"success": False, "error": str(e)}
