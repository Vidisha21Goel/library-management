# 📚 Library Management System API

A RESTful backend API built with Node.js, Express, and MongoDB for managing library books.

---

## 🛠 Tech Stack
- **Node.js** – Runtime environment
- **Express.js** – Web framework
- **MongoDB** – Database
- **Mongoose** – MongoDB object modeling

---

## 📁 Project Structure
```
library-management/
├── controllers/
│   └── bookController.js   # All API logic
├── middleware/
│   └── errorHandler.js     # Global error handling
├── models/
│   └── Book.js             # MongoDB schema
├── routes/
│   └── bookRoutes.js       # API routes
├── .env                    # Environment variables (do NOT upload)
├── .env.example            # Sample env file
├── .gitignore
├── package.json
└── server.js               # Entry point
```

---

## ⚙️ Setup Instructions (Local)

### Step 1: Install Node.js
Download from https://nodejs.org and install.

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Set up MongoDB Atlas (Free Cloud Database)
1. Go to https://www.mongodb.com/atlas
2. Create a free account
3. Create a free cluster
4. Click "Connect" → "Drivers" → copy the connection string
5. Replace `<password>` with your actual password

### Step 4: Configure .env file
Edit the `.env` file and paste your MongoDB connection string:
```
PORT=5000
MONGODB_URI=mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/libraryDB
```

### Step 5: Start the server
```bash
npm start
```
You should see:
```
Connected to MongoDB successfully
Server is running on port 5000
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /books | Add a new book |
| GET | /books | Get all books |
| GET | /books/:id | Get book by ID |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |
| GET | /books/search?title=xyz | Search by title |
| GET | /books/search?author=xyz | Search by author |

---

## 📬 Postman Testing Examples

### Add a Book (POST /books)
```json
{
  "title": "Introduction to Algorithms",
  "author": "Thomas H. Cormen",
  "isbn": "978-0262033848",
  "genre": "Computer Science",
  "publisher": "MIT Press",
  "publicationYear": 2009,
  "totalCopies": 5,
  "shelfLocation": "A1-01",
  "bookType": "Circulating",
  "status": "Available"
}
```

### Search Books
```
GET http://localhost:5000/books/search?title=algorithms
GET http://localhost:5000/books/search?author=cormen
```

---

## 🚀 Deployment

### GitHub
1. Create a new repo on github.com
2. Run these commands:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/library-management.git
git push -u origin main
```

### Render
1. Go to https://render.com and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repo
4. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variable: `MONGODB_URI` = your MongoDB connection string
6. Click "Create Web Service"

---

## 📋 HTTP Status Codes Used
- `200` – Success
- `201` – Created
- `400` – Bad Request
- `404` – Not Found
- `500` – Server Error
