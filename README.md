# Cogniva – Cognitive Wellness AI Platform 🧠

A comprehensive mental health and wellness web application that provides emotional tracking, AI-powered chat support, journaling, sleep monitoring, and mental health condition resources.

## 🌟 Features

- **User Authentication** - Secure sign-in and sign-up with JWT token-based authentication
- **AI Chat Assistant** - Google Generative AI-powered chatbot for mental health support
- **Emotion Tracking** - Real-time facial emotion analysis using DeepFace
- **Journal Management** - Personal journaling system with mood tracking
- **Sleep Tracker** - Monitor and track sleep patterns
- **Daily Questions** - Personalized mental wellness check-ins
- **Mental Health Resources** - Comprehensive A-Z guide on mental health conditions including:
  - ADHD
  - Anxiety
  - Bipolar Disorder
  - Depression
  - OCD
  - PTSD
  - Panic Disorder
  - Sleep Disorders
  - And more...
- **Attachment Style Analysis** - Understand your relationship patterns
- **Gaslighting Detection** - Educational resources on emotional manipulation
- **Interactive Dashboard** - Centralized hub for all wellness activities

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom design
- **JavaScript (Vanilla)** - Client-side interactivity
- **SVG** - Vector graphics for icons
- **Google Fonts** - Inter & Poppins font families
- **Font Awesome** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Python/Flask** - Face analysis microservice

### Database
- **SQLite** (better-sqlite3) - Lightweight database for storing:
  - User accounts
  - Journal entries
  - Daily question responses
  - Chat history

### AI & Machine Learning
- **Google Generative AI** - Conversational AI support
- **DeepFace** - Facial emotion recognition and analysis
- **OpenCV** (cv2) - Image processing

### Security & Authentication
- **bcrypt** - Password hashing
- **JWT (jsonwebtoken)** - Secure token-based authentication
- **CORS** - Cross-origin resource sharing

### Additional Libraries
- **dotenv** - Environment variable management
- **multer** - File upload handling

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v14 or higher)
- **Python** (v3.7 or higher)
- **npm** (comes with Node.js)
- **pip** (Python package installer)

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/clario.git
cd clario
```

### 2. Install Node.js Dependencies
```bash
npm install
```

### 3. Install Python Dependencies
```bash
pip install flask flask-cors deepface opencv-python numpy
```

### 4. Set Up Environment Variables
Create a `.env` file in the root directory:
```env
GOOGLE_API_KEY=your_google_generative_ai_api_key
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

### 5. Initialize Database
The database will be automatically created when you first run the server.

## 💻 Usage

### Start the Node.js Server
```bash
npm start
```
or
```bash
node server.js
```
The server will run on `http://localhost:3000`

### Start the Python Flask Server (for face analysis)
```bash
python server.py
```
The Flask server will run on `http://localhost:5000`

### Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
Clario/
├── public/                     # Frontend files
│   ├── index.html             # Login page
│   ├── signup.html            # Registration page
│   ├── dashboard.html         # Main dashboard
│   ├── chat.html              # AI chat interface
│   ├── journal.html           # Journal entries
│   ├── emotion.html           # Emotion tracking
│   ├── face-analysis.html     # Face analysis interface
│   ├── sleeptracker.html      # Sleep monitoring
│   ├── question.html          # Daily questions
│   ├── condition-az.html      # Mental health resources
│   ├── style.css              # Global styles
│   ├── script.js              # Main JavaScript
│   └── images/                # Image assets
├── server.js                   # Node.js/Express backend
├── server.py                   # Python/Flask face analysis service
├── package.json               # Node.js dependencies
├── wellness.db                # SQLite database (auto-generated)
└── README.md                  # Project documentation
```

## 🔐 API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/login` - User login

### Journal
- `POST /api/journal` - Create journal entry
- `GET /api/journal` - Get all journal entries
- `DELETE /api/journal/:id` - Delete journal entry

### Daily Questions
- `POST /api/daily-question` - Submit daily question response
- `GET /api/daily-questions` - Get all responses

### Chat
- `POST /api/chat` - Send message to AI chatbot
- `GET /api/chat-history` - Retrieve chat history

### Face Analysis
- `POST /analyze` - Analyze facial emotions (Flask server)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Manish**

## 🙏 Acknowledgments

- Google Generative AI for conversational AI
- DeepFace for emotion recognition
- Font Awesome for icons
- Google Fonts for typography

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Note:** Remember to add your Google API key to the `.env` file before running the application. Keep your API keys secure and never commit them to version control.
