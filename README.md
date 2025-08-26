# SIT313 Task 7.1P — Login & Registration (React + Firebase)

This repo implements the required **login & registration page** for DEV@Deakin using **Firebase** and **React Router v6**.  
It satisfies:
- Login with email & password (validated by Firebase Authentication); redirect to Home on success; friendly error on failure.
- Registration (first name, last name, email, password); profile is saved to **Firestore**; automatic redirect back to Login.
- Optional: a **demo-only** client-side `bcryptjs` hash of the password is stored in the user's document (not needed for real apps).

> Based on the brief in your unit handout (Week 6–7).

---

## 1) Quickstart

```bash
npm install
cp .env.example .env   # then paste values from your Firebase Web App
npm run dev            # open the printed local URL (default: http://localhost:5173)
```

---

## 2) Firebase Setup

1. Create a **Firebase Project** and a **Web App**.
2. Copy the config values into `.env`.
3. **Authentication** → enable **Email/Password**.
4. **Firestore Database** → Create database (test mode is fine for local dev).

---

## 3) How it Works

- **Login** uses `signInWithEmailAndPassword` and redirects to `/` (Home) on success.  
- **Register** uses `createUserWithEmailAndPassword` then writes a `users/{uid}` doc with: `firstName`, `lastName`, `email`, and `createdAt`.
- **Routing & Protection**: `ProtectedRoute` guards `/`. Unauthenticated users are redirected to `/login`.
- **Auth State** is tracked with `onAuthStateChanged` (see `AuthContext`).

### Optional bcrypt (demo-only)
To demonstrate hashing per the brief, the app also stores a **client-side bcrypt hash** copy (`demoHashedPassword`) in the user profile document. Not required for real apps—Firebase Auth already secures passwords.

---

## 4) File Map

```
src/
  App.jsx
  styles.css
  pages/Home.jsx
  components/
    Login.jsx
    Register.jsx
    ProtectedRoute.jsx
  context/AuthContext.jsx
  services/firebase.js
.env.example
index.html
vite.config.js
```

---

## 5) Submission Guide

- Private **GitHub repo** named **Task 7.1P**.
- **Demo video**: register → redirect to login → login → protected home.
- Add a **screenshot** and compile all links + screenshot into one PDF (use `submission_template.html` → Print to PDF).

---

## 6) Common Issues

- Blank page → check `.env` values and file name; restart dev server.
- Auth/Firestore errors → ensure Email/Password is enabled and Firestore exists.
- Permission denied → if you tightened rules, allow the owner to read their `users/{uid}` doc or switch to test mode for marking.

— Generated on 2025-08-26
# Task-7.1P
