# 🖊️ InkVerse — Multi-Language Blogging Platform

A full-stack blogging platform supporting multiple languages, user authentication, star ratings, comments, likes, bookmarks, dark/light mode, and a rich text editor.

---

## 📁 Folder Structure

```
blogplatform/
├── client/                    # Frontend (HTML, CSS, Vanilla JS)
│   ├── index.html             # Single Page Application shell
│   ├── css/
│   │   └── style.css          # Complete responsive stylesheet
│   └── js/
│       ├── i18n.js            # Multi-language UI translations
│       ├── api.js             # API fetch helper functions
│       ├── auth.js            # Login, signup, logout logic
│       ├── blogs.js           # Blog CRUD, ratings, comments
│       └── app.js             # Router, theme toggle, toast
│
└── server/                    # Backend (Node.js + Express + MongoDB)
    ├── index.js               # Express app entry point
    ├── seed.js                # Sample data seeder
    ├── .env                   # Environment variables
    ├── package.json
    ├── config/
    │   └── db.js              # MongoDB connection
    ├── models/
    │   ├── User.js            # User schema (auth, bookmarks)
    │   ├── Blog.js            # Blog schema (ratings, likes)
    │   └── Comment.js         # Comment schema
    ├── controllers/
    │   ├── authController.js  # Register, login, bookmark
    │   ├── blogController.js  # CRUD, rate, like
    │   └── commentController.js
    ├── routes/
    │   ├── auth.js
    │   ├── blogs.js
    │   └── comments.js
    └── middleware/
        └── auth.js            # JWT protect & optionalAuth
```

---

## ⚙️ Prerequisites

Make sure you have these installed:

| Tool | Version | Check |
|------|---------|-------|
| Node.js | v16+ | `node -v` |
| npm | v8+ | `npm -v` |
| MongoDB | v5+ | `mongod --version` |

---

## 🚀 Setup Instructions (Step by Step)

### Step 1 — Clone / Download the project

```bash
# If using git:
git clone <your-repo-url>
cd blogplatform

# Or just navigate to the folder:
cd blogplatform
```

### Step 2 — Install Dependencies

```bash
cd server
npm install
```

### Step 3 — Configure Environment

Open `server/.env` and update if needed:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogplatform
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

> ⚠️ Change `JWT_SECRET` to a long random string in production!

### Step 4 — Start MongoDB

Make sure MongoDB is running locally:

```bash
# macOS / Linux
mongod

# Windows (run as Administrator)
net start MongoDB

# Or using MongoDB as a service (Linux)
sudo systemctl start mongod
```

### Step 5 — Seed Sample Data (Optional but Recommended)

```bash
cd server
node seed.js
```

This creates **4 test users** and **6 sample blogs** with ratings, likes, and multilingual content.

**Test Accounts Created:**
| Name | Email | Password |
|------|-------|----------|
| Arjun Sharma | arjun@demo.com | demo123 |
| Priya Mehta | priya@demo.com | demo123 |
| Carlos Rivera | carlos@demo.com | demo123 |
| Sophie Martin | sophie@demo.com | demo123 |

### Step 6 — Start the Server

```bash
cd server
npm start
# OR for development with auto-reload:
npm run dev
```

### Step 7 — Open the App

Visit in your browser:

```
http://localhost:5000
```

---

## 🔌 API Reference

### Auth Endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | `/api/auth/register` | No | Create new account |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Get current user info |
| PUT | `/api/auth/bookmark/:id` | Yes | Toggle blog bookmark |

**Login Request Body:**
```json
{
  "email": "arjun@demo.com",
  "password": "demo123"
}
```

**Login Response:**
```json
{
  "_id": "...",
  "name": "Arjun Sharma",
  "email": "arjun@demo.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Blog Endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| GET | `/api/blogs` | No | List blogs (search, filter, paginate) |
| GET | `/api/blogs/:id` | No | Get single blog |
| POST | `/api/blogs` | Yes | Create blog |
| PUT | `/api/blogs/:id` | Yes (owner) | Update blog |
| DELETE | `/api/blogs/:id` | Yes (owner) | Delete blog |
| POST | `/api/blogs/:id/rate` | Yes | Rate blog (1-5) |
| POST | `/api/blogs/:id/like` | Yes | Toggle like |
| GET | `/api/blogs/user/my` | Yes | Get my blogs |

**Query Parameters for GET /api/blogs:**
```
?search=mongodb       # Full-text search
?language=hi          # Filter by language code
?sort=newest          # newest | oldest | popular
?page=1&limit=9       # Pagination
```

**Rate a Blog:**
```json
POST /api/blogs/:id/rate
{ "value": 5 }
```

### Comment Endpoints

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| GET | `/api/comments/:blogId` | No | Get comments for blog |
| POST | `/api/comments/:blogId` | Yes | Add comment |
| DELETE | `/api/comments/:id` | Yes (owner) | Delete comment |

---

## ✨ Features Explained

### 1. User Authentication
- Passwords hashed with **bcryptjs** (10 salt rounds)
- **JWT tokens** stored in localStorage, valid for 30 days
- Protected routes check token via `Authorization: Bearer <token>` header

### 2. Multi-Language Support
**Blog content** — Authors tag their blog with a language (English, Hindi, Español, etc.). Users can filter blogs by language.

**UI Language** — The interface itself can be switched between English, Hindi, Spanish, and French using the dropdown in the navbar. Translations are stored in `client/js/i18n.js` and applied via `data-i18n` HTML attributes.

### 3. Rich Text Editor
Custom-built rich text editor using `contenteditable` + `document.execCommand()`. Supports:
- Bold, Italic, Underline
- Ordered and Unordered lists
- H2/H3 headings
- Hyperlinks
- Text alignment

### 4. Star Rating System
- Users can rate blogs **1–5 stars**
- Average rating is computed as a **virtual field** in Mongoose
- One rating per user — re-rating updates their existing rating
- Interactive star hover effects in the UI

### 5. Comments
- Authenticated users can post comments on any blog
- Comment authors can delete their own comments
- Comments load separately after blog detail renders

### 6. Bonus Features Implemented
- ☀️/🌙 **Dark/Light Mode** toggle (persisted in localStorage)
- 🔍 **Search** with debouncing (searches title + content + tags)
- 🌐 **Filter by Language** dropdown
- ❤️ **Like** toggle on blogs
- 🔖 **Bookmark** blogs (stored per user in DB)
- 📊 **View counter** increments on each blog open

---

## 🛠️ Common Issues & Fixes

**MongoDB not connecting?**
```bash
# Check if mongod is running
sudo systemctl status mongod   # Linux
brew services list             # macOS
```

**Port 5000 already in use?**
```bash
# Change in server/.env
PORT=3001
```

**Seed script fails?**
```bash
# Make sure you're in the server directory
cd server && node seed.js
```

**Cannot install packages?**
```bash
# Try clearing npm cache
npm cache clean --force
npm install
```

---

## 🚢 Deployment Notes

For production deployment (e.g., on Render, Railway, or a VPS):

1. Set `MONGO_URI` to your **MongoDB Atlas** connection string
2. Set a strong `JWT_SECRET` (use a random 64-character string)
3. Set `NODE_ENV=production`
4. The frontend is served as **static files** by Express — no separate hosting needed

**MongoDB Atlas Free Tier:** https://www.mongodb.com/cloud/atlas

---

## 🧱 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3 (Flexbox/Grid), Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Fonts | Google Fonts (Playfair Display + DM Sans) |

---

Built with ❤️ for B.Tech CSE — Frontend & Advanced Web Development Project
