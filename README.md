
# Anurag Blog

A full-stack MERN blog application developed as part of my B.Tech Computer Science and Engineering project.

The application provides a platform for users to authenticate, publish blog posts, explore content and interact through comments.

## Project Overview

Anurag Blog is built using the MERN stack, combining a React frontend with an Express and Node.js backend and MongoDB for data storage.

## Tech Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- React Router
- Tailwind CSS
- Flowbite React
- Firebase SDK

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Cookie Parser
- bcryptjs

## Main Features

- User registration and authentication
- User-related functionality
- Create and manage blog posts
- View published blog content
- Comment functionality
- MongoDB database integration
- Responsive React-based interface

## Project Structure

```text
anurag-blog-btech/
├── api/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/anurag-k-jha/anurag-blog-btech.git
cd anurag-blog-btech
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Install frontend dependencies

```bash
npm install --prefix client
```

### 4. Configure environment variables

Create `api/.env`:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Configure the frontend environment variables in the appropriate client environment file.

Never commit actual credentials or private API keys.

### 5. Build the frontend

```bash
npm run build --prefix client
```

### 6. Start the backend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

API health endpoint:

```text
http://localhost:3000/api/health
```

## Environment Variables

| Variable | Purpose |
|---|---|
| MONGODB_URI | MongoDB Atlas connection |
| JWT_SECRET | JWT signing secret |
| VITE_FIREBASE_API_KEY | Firebase frontend configuration |

Add any additional environment variables required by your enabled project features.

## Deployment

Deployment configuration and the production website URL will be added after successful deployment and verification.

## Author

**Anurag Kumar Jha**

Computer Science and Engineering Student

- GitHub: https://github.com/anurag-k-jha
