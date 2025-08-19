# AI Shadow Employee - Hackathon App

🎯 **Problem Statement**: Employees waste hours daily shuffling through emails, Jira, Slack/Teams messages, figuring out priorities, preparing for meetings, and writing repetitive replies.

👉 **Solution**: A "shadow intern" AI assistant that handles grunt work and delivers a daily smart plan.

## 🌟 Features

### Core Functionality
- **Daily Work Plan Generator**: AI-powered priority ranking with time blocks
- **Meeting Prep Notes**: Context summaries and talking points
- **Quick Reply Suggestions**: Smart AI-generated responses
- **Unified Dashboard**: All communications in one place

### Technical Features
- Modern React frontend with smooth animations
- Express.js backend API
- Simulated AI responses with realistic delays
- Responsive design with glassmorphism effects
- Real-time data streams simulation

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation & Setup

1. **Clone and Install Dependencies**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

2. **Start Development Servers**
```bash
# Option 1: Start both frontend and backend together
npm run dev:full

# Option 2: Start separately
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend  
npm run dev
```

3. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Demo Credentials
- **Email**: john@company.com
- **Password**: demo123

## 🏗️ Architecture

### Frontend Structure
```
src/
├── components/
│   ├── auth/           # Login components
│   ├── dashboard/      # Main dashboard components
│   └── common/         # Shared components
├── data/              # Mock JSON data
├── hooks/             # React hooks
└── services/          # API services
```

### Backend Structure
```
server/
├── routes/            # API route handlers
│   ├── auth.js       # Authentication endpoints
│   ├── ai.js         # AI service endpoints
│   └── data.js       # Data management endpoints
├── services/         # Business logic
└── index.js          # Server entry point
```

## 🎮 Demo Flow

### 1. Login Experience
- Modern glassmorphism login interface
- Demo credentials auto-fill option
- Smooth loading animations

### 2. Dashboard Overview
- **Left Panel**: Real-time data streams (emails, tasks, messages)
- **Right Panel**: AI-generated insights and plans
- **Navigation**: Tabbed interface for different features

### 3. Daily Plan Generation
- AI analyzes tasks, meetings, and emails
- Generates prioritized work plan with time blocks
- Provides actionable insights and recommendations

### 4. Meeting Preparation
- Select any upcoming meeting
- AI generates context summary from related content
- Provides talking points and preparation notes

### 5. Smart Replies
- Click on any email or message
- AI generates contextually appropriate responses
- Multiple tone options (professional, confident, helpful)

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Heroicons** - Beautiful icons
- **date-fns** - Date manipulation

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin requests
- **dotenv** - Environment variables

### Development Tools
- **ESLint** - Code linting
- **Nodemon** - Auto-restart server
- **Concurrently** - Run multiple commands

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Token verification

### Data Management
- `GET /api/data/tasks` - Fetch tasks
- `GET /api/data/emails` - Fetch emails
- `GET /api/data/meetings` - Fetch meetings
- `GET /api/data/messages` - Fetch messages
- `GET /api/data/all` - Fetch all data

### AI Services
- `POST /api/ai/daily-plan` - Generate daily work plan
- `POST /api/ai/meeting-prep` - Generate meeting preparation
- `POST /api/ai/reply-suggestion` - Generate reply suggestions
- `POST /api/ai/productivity-insights` - Get productivity analytics

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6)
- **Secondary**: Purple (#8B5CF6)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)

### Typography
- **Headings**: Inter font family, bold weights
- **Body**: Inter font family, regular weight
- **Code**: Mono font family

### Animations
- **Page Transitions**: Fade and slide effects
- **Loading States**: Smooth spinners and skeleton screens
- **Micro-interactions**: Hover states and button feedback

## 🔮 Future Enhancements

### Real Integrations
- **Email**: Gmail, Outlook API integration
- **Project Management**: Jira, Asana, Trello APIs
- **Communication**: Slack, Microsoft Teams APIs
- **Calendar**: Google Calendar, Outlook Calendar

### AI Improvements
- **OpenAI Integration**: Real GPT-4 responses
- **Context Learning**: Personalized suggestions
- **Voice Interface**: Speech-to-text capabilities
- **Smart Scheduling**: AI-powered calendar management

### Advanced Features
- **Team Collaboration**: Multi-user support
- **Analytics Dashboard**: Productivity metrics
- **Mobile App**: React Native version
- **Browser Extension**: Quick access toolbar

## 📝 License

MIT License - feel free to use this project for your hackathon or learning purposes!

## 🤝 Contributing

This is a hackathon project, but contributions are welcome! Please feel free to submit issues and pull requests.

---

**Built with ❤️ for the AI Shadow Employee Hackathon**