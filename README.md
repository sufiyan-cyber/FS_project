# 🍽️ MoodBites — Mood-Based Recipe Finder

A full-stack MERN app that serves recipes based on your current emotional state.

---

## 📁 Project Structure

```
moodproject/
├── server/          # Express + Mongoose backend
│   ├── models/Recipe.js
│   ├── routes/recipes.js
│   ├── seed.js
│   ├── server.js
│   └── .env
└── client/          # React + Vite + Tailwind frontend
    └── src/
        ├── components/
        ├── pages/
        ├── context/
        └── App.jsx
```

---

## 🌍 Step 1 — MongoDB Atlas Setup

1. Go to **https://cloud.mongodb.com** → Create a free account
2. Click **"Build a Database"** → Choose **M0 (Free)** → Select any region
3. Create a **username** and **password** (save these!)
4. Under **"Where would you like to connect from?"** → Click **"Add My Current IP Address"**
   - For development, you can also use **0.0.0.0/0** (allow all) — Click "Add IP Address"
5. Click **"Finish and Close"** → then **"Go to Databases"**
6. Click **"Connect"** on your cluster → **"Drivers"** → Copy the connection string
7. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<password>` with your actual password, and change the path to `/moodrecipes`:
   ```
   mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/moodrecipes?retryWrites=true&w=majority
   ```

---

## ⚙️ Step 2 — Create the .env File

In the `server/` folder, create a file called `.env`:

```bash
# server/.env
MONGO_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/moodrecipes?retryWrites=true&w=majority
PORT=5000
```

---

## 📦 Step 3 — Install Dependencies

Open **two terminals**.

**Terminal 1 — Server:**
```bash
cd moodproject/server
npm install
```

**Terminal 2 — Client:**
```bash
cd moodproject/client
npm install
```

---

## 🌱 Step 4 — Seed the Database

In the `server/` terminal, run once:

```bash
cd moodproject/server
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing recipes
🌱 Seeded 16 recipes successfully!
📊 Summary: { happy: 4, stressed: 4, lazy: 4, energetic: 4 }
👋 Disconnected. Seed complete!
```

---

## 🚀 Step 5 — Run the Application

**Terminal 1 — Start backend (port 5000):**
```bash
cd moodproject/server
npm run dev
```

**Terminal 2 — Start frontend (port 5173):**
```bash
cd moodproject/client
npm run dev
```

Open your browser at: **http://localhost:5173**

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/recipes?mood=happy` | Get recipes by mood |
| GET | `/api/recipes?mood=stressed` | Stressed mood recipes |
| GET | `/api/recipes?mood=lazy` | Lazy mood recipes |
| GET | `/api/recipes?mood=energetic` | Energetic mood recipes |
| GET | `/api/recipes/:id` | Get single recipe by ID |

Valid mood values: `happy`, `stressed`, `lazy`, `energetic`

---

## ✨ Features

- 🎭 **4 Mood Categories** — Happy, Stressed, Lazy, Energetic
- 🍳 **16 Detailed Recipes** — Real ingredients & step-by-step instructions
- 🌙 **Dark/Light Mode** — Persisted to localStorage
- ✅ **Ingredient Checklist** — Tap to check off ingredients as you cook
- 📱 **Fully Responsive** — Mobile sheet, desktop modal
- ⚡ **Framer Motion** — Smooth page transitions & hover effects
- 🎨 **Tailwind CSS** — Vibrant gradients and premium design
