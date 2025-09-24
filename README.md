# 🤖 AI ChatBot - MERN Stack Application

A modern, full-stack AI ChatBot application built with MERN stack (MongoDB, Express.js, React, Node.js) featuring real-time chat functionality powered by Google's Gemini AI.

![AI ChatBot](https://img.shields.io/badge/AI-ChatBot-purple?style=for-the-badge&logo=openai)
![MERN Stack](https://img.shields.io/badge/MERN-Stack-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)

## ✨ Features

- 🎨 **Modern UI/UX**: Beautiful black-purple-blue gradient design
- 🤖 **AI-Powered Chat**: Powered by Google's Gemini AI
- 🔐 **User Authentication**: JWT-based authentication with Google OAuth
- 💾 **Session Management**: Persistent chat sessions with MongoDB
- 📱 **Responsive Design**: Works perfectly on desktop and mobile
- 🎯 **Real-time Chat**: Instant AI responses
- 🔄 **Session History**: Save and manage multiple chat sessions
- 🌟 **Professional Branding**: Custom footer with developer info

## 🚀 Tech Stack

### Frontend
- **React 18+** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **React Markdown** for message rendering
- **Google OAuth** for authentication

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** for cross-origin requests

### AI Integration
- **Google Gemini AI** API
- **Real-time message processing**

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**
- **Google Gemini API Key** (from [Google AI Studio](https://aistudio.google.com/))

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-chatbot-mern.git
cd ai-chatbot-mern
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Backend Environment Variables (.env):**
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-chatbot
JWT_SECRET=your_jwt_secret_here
SECRET=your_jwt_secret_here
GOOGLE_CLIENT_ID=your_google_client_id
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../Frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Frontend Environment Variables (.env):**
```env
VITE_BACKEND=http://localhost:3000
VITE_API_BASE=https://generativelanguage.googleapis.com/v1beta
VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### 4. Get API Keys

#### Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Copy the key and add it to your frontend `.env` file

#### Google OAuth (Optional)
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add the client ID to your backend `.env` file

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3000`

### Start Frontend Development Server

```bash
cd Frontend
npm run dev
```

The frontend will run on `http://localhost:5173` (or next available port)

## 📱 Usage

1. **Sign Up/Login**: Create an account or login with existing credentials
2. **Start Chatting**: Type your message and get AI responses
3. **Manage Sessions**: Create new sessions or switch between existing ones
4. **Logout**: Use the logout button in the header or footer

## 🎨 Customization

### Changing Colors
The app uses a black-purple-blue color scheme. To customize:

1. **Main Colors**: Update Tailwind classes in components
2. **Gradients**: Modify `bg-gradient-to-*` classes
3. **Branding**: Update footer content in `Footer.jsx`

### Adding Features
- **New AI Models**: Modify the Gemini API call in `ChatSection.jsx`
- **Additional Auth**: Extend authentication in backend controllers
- **Database Schema**: Update Mongoose models in `Models/` directory

## 📁 Project Structure

```
ai-chatbot-mern/
├── backend/
│   ├── Controller/
│   │   ├── AuthController.js
│   │   └── History.js
│   ├── Middlewares/
│   │   ├── loggedInOnly.js
│   │   └── LoginValidation.js
│   ├── Models/
│   │   ├── db.js
│   │   ├── History.js
│   │   └── user.js
│   ├── Routes/
│   │   ├── AuthRouter.js
│   │   ├── Google.js
│   │   ├── historyRouter.js
│   │   └── verify.js
│   ├── index.js
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatSection.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── ProtectedRoute/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `POST /api/auth/google` - Google OAuth login

### Chat History
- `POST /history/session` - Create new chat session
- `POST /history/message` - Add message to session
- `GET /history/session/:id` - Get session by ID
- `GET /history/user/:userId/sessions` - Get user sessions
- `GET /history/delete/:sessionId` - Delete session

### Health Check
- `GET /health` - Server health status

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`

2. **Gemini API Error**
   - Verify API key is correct
   - Check API quota limits

3. **CORS Issues**
   - Ensure frontend URL is whitelisted in backend CORS settings

4. **Port Already in Use**
   - Change port in `.env` or kill existing process

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Arbaz Ahmad Ansari**
- MERN Stack Developer
- GitHub: [@arbazahmadansari](https://github.com/arbazahmadansari)
- LinkedIn: [Arbaz Ahmad Ansari](https://linkedin.com/in/arbazahmadansari)
- Email: arbazahmadansari@gmail.com

## 🙏 Acknowledgments

- Google Gemini AI for providing the AI capabilities
- React and Node.js communities for excellent documentation
- Tailwind CSS for beautiful styling utilities

---

⭐ **Star this repository if you found it helpful!**
