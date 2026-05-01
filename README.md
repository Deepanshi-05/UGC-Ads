# 🚀 UGC Short Video Ads Generator (AI SaaS)

![Status](https://img.shields.io/badge/Status-Active-success)
![Stack](https://img.shields.io/badge/Stack-PERN-blue)
![AI](https://img.shields.io/badge/AI-Gemini-orange)

An AI-powered full-stack application that generates high-converting UGC (User Generated Content) advertisement videos and images from user prompts.

This project demonstrates real-world full stack development with authentication, database integration, AI workflows, and scalable backend architecture.

---

## 🔥 Features

- 🎥 Generate UGC-style ad videos and images from user prompts  
- 🔐 Secure authentication and user management  
- 🤖 AI-based script and content generation using Google Gemini API  
- 🗄️ PostgreSQL database integration   
- ⚙️ Background job handling using Inngest  
- 📊 Error tracking and monitoring using Sentry  
- 🔗 REST API-based backend architecture  

---

## 🛠️ Tech Stack

### **Frontend**
- React.js  

### **Backend**
- Node.js  
- Express.js  

### **Database**
- PostgreSQL  

### **Authentication**
- Clerk  

### **AI Integration**
- Google Gemini API  

### **Background Jobs**
- Inngest  

### **Monitoring**
- Sentry  

---

## ⚙️ How It Works

1. User enters a prompt for ad content  
2. Frontend sends request to backend API  
3. Backend processes request and calls Gemini API  
4. AI generates content (script/image/video)  
5. Data is stored in PostgreSQL  
6. Output is displayed to the user  
7. Background jobs handle asynchronous tasks  
8. Errors are tracked using Sentry  

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Deepanshi-05/your-repo-name.git
cd your-repo-name
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Setup Environment Variables

Create a `.env` file in the root directory and add:

```env
GEMINI_API_KEY=your_gemini_api_key
DATABASE_URL=your_postgresql_url
CLERK_PUBLISHABLE_KEY=your_clerk_api_key
CLERK_SECRET_KEY=your_secret_key
CLERK_WEBHOOK_SIGNING_KEY=your_cleark_webhook_signing_key
SENTRY_DSN=your_sentry_dsn
CLOUDINARY_URL=your_cloudinary_url
```

---

### 4. Run the Application

**Frontend**
```bash
npm run dev
```

**Backend**
```bash
node server.js
```

---

## 📌 Use Cases

- AI-based marketing tools  
- SaaS product development  
- Content automation platforms  
- Startup MVP projects  

---

## 📊 Future Improvements

- 🎬 Add real video rendering pipeline using FFmpeg  
- 💳 Integrate payment gateway (Stripe) for subscriptions  
- 📈 Add analytics dashboard for user insights  
- 🌍 Multi-language support  
- ⚡ Improve performance and caching  
- 🧠 Enhance AI prompt engineering  
- 📱 Improve mobile responsiveness  
- 🔐 Add advanced security (rate limiting, JWT, etc.)  

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository  
2. Create your branch (`git checkout -b feature/new-feature`)  
3. Commit changes (`git commit -m 'Add feature'`)  
4. Push (`git push origin feature/new-feature`)  
5. Open a Pull Request  

---

## 📬 Contact

- GitHub: https://github.com/Deepanshi-05  
- Email: sabrandeepanshi23@gmail.com  

---

⭐ If you found this project useful, consider giving it a star!
