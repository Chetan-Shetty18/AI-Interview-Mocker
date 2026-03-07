# AI Mock Interview Platform

An AI-powered mock interview application that helps users practice real-world interview scenarios and receive intelligent feedback using Large Language Models (LLMs).

## 🚀 Features
- Role-based mock interviews
- AI-generated interview questions
- Real-time answer recording
- Automated feedback and scoring
- Interview history and performance tracking

## 🛠️ Tech Stack
- Next.js (App Router)
- Tailwind CSS
- Google Gemini API
- Clerk Auth

## 📦 Local Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd ai-interview-mocker
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your:
- DATABASE_URL (Neon PostgreSQL)
- NEXT_PUBLIC_GEMINI_API_KEY (Google Gemini)
- NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY & CLERK_SECRET_KEY (Clerk Auth)

4. **Run database migrations**
```bash
npm run db:push
```

5. **Start development server**
```bash
npm run dev
```

## 🚀 Deployment (Vercel)

1. **Push to GitHub**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Deploy on Vercel**
- Connect your GitHub repository to Vercel
- Add environment variables in Vercel dashboard
- Deploy!

## 📝 Environment Variables

Required environment variables:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXT_PUBLIC_GEMINI_API_KEY` - Google Gemini API key
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk authentication
- `CLERK_SECRET_KEY` - Clerk authentication
- `NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT` - Number of questions (default: 5)
- `NEXT_PUBLIC_INFORMATION` - App information message
