# 🚀 ProjHub - Student Project Hub

> **Your Ultimate Platform for Finding, Learning, and Building Amazing Projects**

A comprehensive web platform designed to help students discover project ideas, find the right tech stack, and get professional mentorship. Features 120+ curated project ideas across 8 domains with detailed roadmaps, tech stacks, and learning outcomes.

[![Live Demo](https://img.shields.io/badge/demo-live-brightgreen)](http://localhost:3000)
[![Made with React](https://img.shields.io/badge/Made%20with-React-61dafb)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## ✨ Features

### 📚 **120+ Project Ideas**
- **8 Domains**: Web Dev, AI/ML, Mobile Dev, Cybersecurity, Cloud/DevOps, IoT, Data Science, Blockchain
- **4 Difficulty Levels**: Mini, Intermediate, Advanced, Hackathon
- Detailed descriptions, tech stacks, and learning outcomes for each project
- Complete roadmap with step-by-step implementation guide

### 🔍 **Smart Filtering**
- Search by project name or technology
- Filter by difficulty level (Mini to Hackathon)
- Filter by domain (Web, AI, Mobile, Security, etc.)
- Real-time results with responsive UI

### 📋 **Project Details**
- Problem statement and real-world use cases
- Comprehensive tech stack recommendations
- Feature lists and learning outcomes
- Time estimates and resume value indicators
- Step-by-step implementation roadmap

### 💼 **Professional Services**
- 1-on-1 Mentorship programs
- Code review and debugging assistance
- Architecture and design consultation
- Learning-focused development support

### 📧 **Contact Form**
- Direct email integration to: **sriramdivilash@gmail.com**
- Instant request submission for project help
- Detailed form with budget and timeline options
- Professional response within 24 hours

---

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript
- **Routing**: React Router DOM v7
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide React
- **Build Tool**: Vite 6
- **Package Manager**: npm

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd student-project-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   Navigate to: http://localhost:3000
   ```

---

## 📁 Project Structure

```
student-project-hub/
├── pages/                    # Page components
│   ├── HomePage.tsx         # Landing page
│   ├── ProjectIdeasPage.tsx # Projects listing with filters
│   ├── ProjectDetailsPage.tsx # Individual project details
│   ├── ServicesPage.tsx     # Services offered
│   ├── RequestPage.tsx      # Contact/request form
│   ├── AboutPage.tsx        # About section
│   ├── ContactPage.tsx      # Contact information
│   └── LegalPage.tsx        # Terms and privacy
├── App.tsx                   # Main app with routing
├── constants.tsx            # 120+ project ideas data
├── types.ts                 # TypeScript interfaces
├── index.tsx                # App entry point
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.ts           # Vite configuration
└── tsconfig.json            # TypeScript config
```

---

## 📊 Project Coverage

### Web Development (32 Projects)
- **Mini**: Landing Page Builder, Weather App, To-Do List, Portfolio Generator, URL Shortener, Resume Builder, Theme Toggle, Blog UI
- **Intermediate**: Job Board, Event Booking, Restaurant Menu, Notes Platform, E-Commerce, Quiz Platform, Freelancer Marketplace, Expense Tracker, Movie Recommendation
- **Advanced**: Real-Time Chat, Collaborative Whiteboard, Multi-Tenant SaaS, Code Compiler, Social Media Clone
- **Hackathon**: AI Study Planner, Smart Complaint Portal, Disaster Relief Finder

### AI/ML (28 Projects)
- **Mini**: Spam Classifier, Handwritten Digit Recognition, Sentiment Analysis, FAQ Chatbot, Language Translator, Face Detection, Image Caption Generator, Resume Keyword Checker
- **Intermediate**: Fake News Detection, Movie Recommendation System, Plant Disease Detection, Student Performance Predictor, Voice Assistant, Interview Prep Bot, Fitness Trainer, Emotion Detection, Stock Price Prediction
- **Advanced**: Sign Language Translator, Video Summarizer, DeepFake Detection, Medical Diagnosis Assistant, Face Recognition Attendance
- **Hackathon**: Road Accident Alert, Disaster Prediction, Exam Cheat Detection

### Mobile Development (22 Projects)
- **Mini**: BMI Calculator, Habit Tracker, Daily Quote App, Flashcard App, Expense Split Calculator, Pomodoro Timer
- **Intermediate**: Food Delivery UI, Doctor Appointment, Bus Tracking, Notes with Cloud Sync, Chat App, Learning App, Grocery Inventory, Banking UI
- **Advanced**: Real-Time Delivery Tracking, Video Editing, AR Shopping, Multi-Vendor Ecommerce
- **Hackathon**: Emergency SOS, Blood Donation Finder

### Cybersecurity (18 Projects)
- **Mini**: Password Strength Checker, Port Scanner, Hash Generator, File Encryption, Phishing URL Detector
- **Intermediate**: Secure Login System, Vulnerability Scanner, Firewall Dashboard, Secure File Sharing, Network Monitoring, OTP Authentication
- **Advanced**: SOC Dashboard, Malware Analyzer, End-to-End Encrypted Chat
- **Hackathon**: Cyber Awareness Game

### Cloud/DevOps (10 Projects)
- **Mini**: Dockerized API, CI/CD Pipeline, Static Hosting
- **Intermediate**: Kubernetes Deployment, AWS S3 System, Prometheus + Grafana, Cloud Backup, Multi-Environment Deployment
- **Advanced**: Auto-Scaling Microservices, Serverless SaaS

### IoT/Embedded (5 Projects)
- **Mini**: Smart Home Light Control, Temperature Monitoring
- **Intermediate**: RFID Attendance, Smart Agriculture
- **Hackathon**: Smart Flood Alert

---

## 📧 Email Integration Setup

The contact form sends submissions directly to your Gmail. Follow these steps:

1. **Sign up for Web3Forms** (free forever)
   - Visit: https://web3forms.com
   - Create account with your email
   - Get your Access Key

2. **Configure the form**
   - Open `pages/RequestPage.tsx`
   - Find line 23: `formDataObj.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY');`
   - Replace with your actual key

3. **Test it!**
   - Go to `/request` page
   - Submit a test form
   - Check your inbox: **sriramdivilash@gmail.com**

For detailed instructions, see [EMAIL_SETUP.md](EMAIL_SETUP.md)

---

## 🎨 Customization

### Adding New Projects
1. Open `constants.tsx`
2. Add new project object to `PROJECT_IDEAS` array:
   ```typescript
   {
     id: 'unique-id',
     title: 'Project Title',
     shortDescription: 'Brief description',
     fullDescription: 'Detailed description',
     problemStatement: 'What problem does it solve?',
     useCase: 'Real-world application',
     techStack: ['Domain Keyword', 'Tech1', 'Tech2'],
     difficulty: Difficulty.Mini, // or Intermediate, Advanced, Hackathon
     timeToComplete: 'X days/weeks',
     resumeValue: 'High - why it matters',
     features: ['Feature 1', 'Feature 2'],
     learningOutcomes: ['Skill 1', 'Skill 2'],
     roadmap: ['Step 1', 'Step 2']
   }
   ```

### Updating Services
Modify the `SERVICES` array in `constants.tsx` to update pricing and offerings.

### Changing Theme Colors
- Primary color: Blue (Tailwind classes: `bg-blue-600`, `text-blue-600`)
- Edit Tailwind classes in component files to customize

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
npm run build
# Then connect your GitHub repo to Vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the dist/ folder to Netlify
```

### Build for Production
```bash
npm run build
npm run preview  # Test production build locally
```

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available for educational purposes.

---

## 👨‍💻 Developer

**Sriram Divilash**
- 📧 Email: sriramdivilash@gmail.com
- 🌐 Website: [ProjHub](http://localhost:3000)

---

## 🙏 Acknowledgments

- Built with ❤️ for students and aspiring developers
- Inspired by the need for quality project ideas and mentorship
- Powered by modern web technologies

---

## 📞 Support

Need help or have questions?
- 📧 Email: sriramdivilash@gmail.com
- 💬 Submit a request through the website
- 🐛 Report issues on GitHub

---

<div align="center">
  <strong>⭐ Star this repo if you find it helpful!</strong>
  <br><br>
  Made with 💙 by Sriram Divilash
</div>
