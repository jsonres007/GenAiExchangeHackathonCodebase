from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv

# Import services
from services.auth_service import auth_required
from api.user_routes import user_bp
from api.trip_routes import trip_bp
from api.payment_routes import payment_bp
from api.ai_routes import ai_bp

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Register blueprints
app.register_blueprint(user_bp, url_prefix='/api/users')
app.register_blueprint(trip_bp, url_prefix='/api/trips')
app.register_blueprint(payment_bp, url_prefix='/api/payments')
app.register_blueprint(ai_bp, url_prefix='/api/ai')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "message": "Trip Planner API is running"}), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
