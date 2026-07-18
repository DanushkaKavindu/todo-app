# Pathway — Task, Plan & Learning Tracker (Firebase edition)

A fully responsive productivity dashboard: soft pastel gradients, glass sidebar, rounded stat
cards, progress rings — matching your reference UI. Lets you:

- Add and manage **daily / weekly / monthly tasks**
- Track **future plans / goals** with target dates and status
- Track **tutorial video courses**: total, completed, and remaining videos, with a progress ring

**Stack:** React (Vite) + Tailwind CSS, talking directly to **Firebase** — Firebase Authentication
for login/signup, and Firestore as the database. No separate backend server to run or host.

```
todo-app/
├── frontend/          React + Tailwind dashboard (talks directly to Firebase)
├── firestore.rules    Security rules (each user can only access their own data)
└── firebase.json      Firebase Hosting config
```

---

## 1. Create your Firebase project (one-time, ~5 min)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and sign in with a Google account.
2. Click **Add project**, give it a name (e.g. `pathway-todo`), and finish the wizard (you can skip Google Analytics).
3. In the left sidebar, click **Build → Authentication → Get started**. Under **Sign-in method**, enable **Email/Password**.
4. In the left sidebar, click **Build → Firestore Database → Create database**. Choose **Start in production mode**, pick a location close to you, click **Enable**.
5. In the left sidebar, click the gear icon → **Project settings**. Scroll to **Your apps**, click the **`</>`** (web) icon, register an app (any nickname), and you'll be shown a `firebaseConfig` object like:
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "pathway-todo.firebaseapp.com",
     projectId: "pathway-todo",
     storageBucket: "pathway-todo.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abc123"
   };
   ```
   Keep this visible — you'll need each value in the next step.

## 2. Configure the frontend

```bash
cd frontend
npm install
cp .env.example .env
```

Open `.env` and paste in the values from your `firebaseConfig` (drop the quotes):
```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=pathway-todo.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=pathway-todo
VITE_FIREBASE_STORAGE_BUCKET=pathway-todo.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

## 3. Apply the Firestore security rules

This makes sure each signed-in user can only read/write their own tasks, plans, and videos —
important since there's no backend server checking this for you anymore.

**Easiest way (no CLI needed):**
1. In Firebase Console → **Firestore Database → Rules** tab.
2. Delete the default rules and paste in the contents of `firestore.rules` from this project.
3. Click **Publish**.

## 4. Run it locally

```bash
cd frontend
npm run dev
```
Open **http://localhost:5173**, click "Create one" to register, and start using the dashboard.
That's it — no second terminal, no database connection string, no CORS setup.

---

## 5. Hosting it for free (Firebase Hosting)

Since everything already lives in Firebase, hosting is the simplest part.

1. Install the Firebase CLI (one-time):
   ```bash
   npm install -g firebase-tools
   ```
2. Log in:
   ```bash
   firebase login
   ```
3. From the project root (`todo-app/`), connect it to your Firebase project:
   ```bash
   firebase use --add
   ```
   Select the project you created in Step 1.
4. Build the frontend:
   ```bash
   cd frontend
   npm run build
   cd ..
   ```
5. Deploy:
   ```bash
   firebase deploy
   ```
6. Firebase gives you a live URL like `https://pathway-todo.web.app` — open it, and your app is live.

To publish updates later, just repeat steps 4–5 (`npm run build` then `firebase deploy` from the
project root).

### Alternative hosts
Since this is now a static frontend, you could also deploy the `frontend/dist` folder to
**Vercel** or **Netlify** instead of Firebase Hosting — either works fine, since all the backend
logic lives in Firebase itself, not in a server you host.

---

## Notes

- **Data model:** each signed-in user's data lives under `users/{their-uid}/tasks`,
  `users/{their-uid}/plans`, and `users/{their-uid}/videos` in Firestore — so multiple people can
  use the same deployment without seeing each other's data.
- **Forgot your Firebase config later?** Firebase Console → gear icon → Project settings → scroll
  to "Your apps".
- **Free tier limits:** Firebase's free "Spark" plan comfortably covers a personal project like
  this (50k reads/20k writes per day on Firestore, 10k monthly active users on Auth).
