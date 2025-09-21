# TripPlannerAI - Personalized Trip Planner with AI

TripPlannerAI is an AI-powered personalized trip planner that dynamically creates end-to-end itineraries tailored to individual budgets, interests, and real-time conditions with seamless booking capabilities.

## Features

- **AI-Powered Recommendations**: Get personalized trip recommendations based on your interests, budget, and travel style.
- **Dynamic Itineraries**: Create flexible itineraries that adapt to weather changes, local events, and your preferences.
- **Seamless Booking**: Book your entire trip with just one click after finalizing your perfect itinerary.
- **Multilingual Support**: Plan your trip in your preferred language with our multilingual interface.
- **Local Insights**: Discover hidden gems and authentic experiences with local recommendations.
- **Real-time Updates**: Stay informed with real-time updates on weather, events, and travel conditions.

## Tech Stack

- **Frontend**: React.js, Material-UI
- **Backend**: Python Flask
- **Database**: Firebase Firestore
- **AI Services**: Google Gemini API, Vertex AI
- **External APIs**: Google Maps, Weather API, Events API, EMT booking API
- **Authentication**: Firebase Authentication
- **Payment Processing**: Stripe API
- **Hosting**: Google Cloud Platform

## Project Structure

```
TripPlannerAI/
├── backend/
│   ├── api/              # API routes
│   ├── models/           # Data models
│   ├── services/         # Business logic
│   ├── utils/            # Utility functions
│   ├── config/           # Configuration files
│   ├── app.py            # Main application file
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── public/           # Static files
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── context/      # Context providers
│   │   ├── services/     # API services
│   │   ├── utils/        # Utility functions
│   │   ├── i18n/         # Internationalization
│   │   ├── assets/       # Images, fonts, etc.
│   │   ├── App.js        # Main App component
│   │   └── index.js      # Entry point
│   └── package.json      # JavaScript dependencies
└── docs/                 # Documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python (v3.8 or higher)
- Firebase account
- Google Cloud Platform account
- Git

### Downloading the Application

1. Clone the repository:
   ```bash
   git clone https://github.com/jsonres007/GenAiExchangeHackathon.git
   cd GenAiExchangeHackathon
   ```

   Or download and extract the ZIP file from GitHub.

### Firebase Setup

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. Enable Authentication services:
   - Go to Authentication > Sign-in method
   - Enable Email/Password authentication

3. Create a Firestore database:
   - Go to Firestore Database > Create database
   - Start in production mode
   - Choose a location close to your users

4. Generate Firebase configuration:
   - Go to Project settings > General
   - Scroll down to "Your apps" and click the web app icon (</>)
   - Register your app with a nickname
   - Copy the Firebase configuration object

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd TripPlannerAI/backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file in the backend directory:
   ```bash
   touch .env
   ```

5. Add the following environment variables to the `.env` file:
   ```
   FLASK_APP=app.py
   FLASK_ENV=development
   FLASK_DEBUG=1
   FIREBASE_API_KEY=your_firebase_api_key
   FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   FIREBASE_PROJECT_ID=your_firebase_project_id
   FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   FIREBASE_APP_ID=your_firebase_app_id
   ```

6. Create a Firebase service account key:
   - Go to Project settings > Service accounts
   - Click "Generate new private key"
   - Save the JSON file as `firebase-credentials.json` in the `backend/config/` directory

7. Run the Flask server:
   ```bash
   python app.py
   ```
   The backend server will start at http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd TripPlannerAI/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the frontend directory:
   ```bash
   touch .env
   ```

4. Add the following environment variables to the `.env` file:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_firebase_app_id
   ```

5. Run the development server:
   ```bash
   npm start
   ```
   The frontend will be available at http://localhost:3000

### Running with Docker (Optional)

1. Make sure Docker and Docker Compose are installed on your system.

2. From the root directory, run:
   ```bash
   docker-compose up
   ```
   This will start both the frontend and backend services.

### Accessing the Application

1. Open your browser and navigate to http://localhost:3000

2. Register a new account or log in with the following test credentials:
   - Email: test@example.com
   - Password: password123

3. Start planning your trip!

### Troubleshooting

- **Firebase Configuration Issues**: Ensure your Firebase project has Firestore and Authentication enabled.
- **CORS Errors**: If you encounter CORS errors, make sure your backend is running and the `REACT_APP_API_URL` is correctly set.
- **Node Module Issues**: If you encounter errors with node modules, try deleting the `node_modules` folder and running `npm install` again.
- **Environment Variables**: If environment variables aren't being recognized, restart your development server after setting them.

## API Documentation

The backend provides the following API endpoints:

- **Authentication**
  - `POST /api/users/register` - Register a new user
  - `GET /api/users/profile` - Get user profile
  - `PUT /api/users/profile` - Update user profile
  - `GET /api/users/preferences` - Get user preferences
  - `PUT /api/users/preferences` - Update user preferences

- **Trips**
  - `POST /api/trips` - Create a new trip
  - `GET /api/trips` - Get all trips for a user
  - `GET /api/trips/<trip_id>` - Get trip details
  - `PUT /api/trips/<trip_id>` - Update trip details
  - `DELETE /api/trips/<trip_id>` - Delete a trip
  - `POST /api/trips/<trip_id>/generate` - Generate itinerary
  - `POST /api/trips/<trip_id>/save` - Save itinerary
  - `POST /api/trips/<trip_id>/book` - Book itinerary

- **AI Services**
  - `POST /api/ai/recommendations` - Get AI recommendations
  - `GET /api/ai/destinations/<destination_id>/insights` - Get destination insights
  - `GET /api/ai/weather` - Get weather forecast
  - `GET /api/ai/events` - Get local events
  - `POST /api/ai/optimize` - Optimize itinerary
  - `POST /api/ai/translate` - Translate content

- **Payments**
  - `POST /api/payments/intent` - Create payment intent
  - `POST /api/payments/confirm` - Confirm payment
  - `GET /api/payments/<payment_id>/status` - Get payment status
  - `GET /api/payments/history` - Get payment history
  - `POST /api/payments/webhook` - Payment webhook

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Google AI technologies (Gemini, Vertex AI)
- Firebase and Google Cloud Platform
- Material-UI for the beautiful UI components
- All the contributors who have helped shape this project
