# Habitflow – Build Better Habits, One Day at a Time

**Habitflow** is a full-stack habit tracking and productivity application designed to help users build consistent habits, manage daily tasks, track their progress, and improve their daily routines.

## 🚀 Features

- **Authentication**
  - User registration and login.
  - Google authentication.
  - Email OTP verification.
  - Password recovery.

- **Habit Management**
  - Create new habits.
  - Update and delete habits.
  - Track daily habit completion.
  - Monitor habit consistency.

- **Task Management**
  - Create and manage daily tasks.
  - Update task status.
  - Track task completion and productivity.

- **Analytics Dashboard**
  - Track habit progress.
  - Monitor task completion.
  - Visualize personal productivity.

- **Challenges**
  - 21-Day Challenge.
  - 75 Hard Challenge.
  - 90-Day Challenge.

- **User Experience**
  - Responsive design for desktop, tablet and mobile.
  - Light and dark theme support.
  - User-friendly dashboard.

## 🛠️ Tech Stack

**Frontend**
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Shadcn UI

**Backend**
- Next.js API Routes
- Node.js
- MongoDB
- Mongoose

**Authentication & Services**
- NextAuth.js
- JWT
- Resend Email Service
- Google OAuth

**Deployment & Tools**
- Git and GitHub
- Vercel
- MongoDB Atlas

## 📂 Project Structure

```text
Habit_tracker/
│
├── emails/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── models/
│   ├── types/
│   └── ...
│
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SangameshwarGaikwad21/Habit_tracker.git
```

### 2. Navigate to the project

```bash
cd Habit_tracker
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string

NEXTAUTH_SECRET=your_authentication_secret
NEXTAUTH_URL=http://localhost:3000

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

RESEND_API_KEY=your_resend_api_key
```

Use the actual variable names required by your project configuration.

### 5. Run the development server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

## 🔐 Security

- Environment variables are used for sensitive configuration.
- Authentication is required for protected application features.
- Passwords should be securely hashed.
- User-specific data should be protected from unauthorized access.

## 🎯 Project Goals

The main goal of Habitflow is to help individuals develop discipline, maintain consistency, and improve productivity through habit tracking and daily task management.

## 👨‍💻 Author

**Sangameshwar Gaikwad**

- GitHub: [SangameshwarGaikwad21](https://github.com/SangameshwarGaikwad21)
- Portfolio: [My Portfolio](https://sangam-gaikwad.vercel.app/)

---

⭐ If you find Habitflow useful, consider giving this repository a star!

**Build habits. Stay consistent. Become better every day.**
