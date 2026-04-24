# 🔗 URL Shortener API

A REST API to shorten long URLs, track clicks, and redirect users — built with **Express.js** and **MongoDB**.

## 🛠️ Tech Stack
- **Node.js** + **Express.js** — Server & routing
- **MongoDB** + **Mongoose** — Database
- **nanoid** — Short code generation
- **dotenv** — Environment variables

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/url-shortener.git
cd url-shortener
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/urlshortener
BASE_URL=http://localhost:3000
```

### 4. Run the server
```bash
npm run dev
```

---

## 📬 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/url/shorten` | Shorten a long URL |
| `GET` | `/:shortCode` | Redirect to original URL |
| `GET` | `/api/url/all` | Get all shortened URLs |
| `GET` | `/api/url/stats/:shortCode` | Get click stats |
| `DELETE` | `/api/url/:shortCode` | Delete a short URL |

---

## 🧪 Example Usage

### Shorten a URL
```http
POST /api/url/shorten
Content-Type: application/json

{
  "originalUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
}
```

**Response:**
```json
{
  "message": "URL shortened successfully",
  "shortUrl": "http://localhost:3000/abc123",
  "data": {
    "originalUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "shortCode": "abc123",
    "clicks": 0
  }
}
```

### Get Stats
```http
GET /api/url/stats/abc123
```

**Response:**
```json
{
  "originalUrl": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  "shortUrl": "http://localhost:3000/abc123",
  "clicks": 5,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

---

## 📁 Folder Structure
```
url-shortener/
├── src/
│   ├── config/db.js
│   ├── controllers/urlController.js
│   ├── models/urlModel.js
│   ├── routes/urlRoutes.js
│   ├── middleware/errorHandler.js
│   └── index.js
├── .env
├── .gitignore
├── README.md
└── package.json
```
