import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import postRoutes from "./routes/post.route.js";
import commentRoutes from "./routes/comment.route.js";

// Load environment variables for local development.
// On Vercel, environment variables are supplied through Project Settings.
dotenv.config();

// Resolve the current file and project directories.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Create Express application.
const app = express();

// MongoDB connection promise prevents multiple simultaneous connections.
let mongoConnectionPromise = null;

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI environment variable is missing.");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!mongoConnectionPromise) {
    mongoConnectionPromise = mongoose
      .connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
      })
      .then(() => {
        console.log("MongoDB connected successfully.");
      })
      .catch((error) => {
        mongoConnectionPromise = null;
        console.error("MongoDB connection failed:", error.message);
        throw error;
      });
  }

  return mongoConnectionPromise;
};

// Common middleware.
app.use(express.json());
app.use(cookieParser());

// Health-check endpoint.
app.get("/api/health", async (req, res) => {
  try {
    await connectDB();

    res.status(200).json({
      success: true,
      message: "Anurag Blog API is running.",
      database: "connected",
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable.",
      database: "disconnected",
    });
  }
});

// Connect to MongoDB before processing other API requests.
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable.",
    });
  }
});

// API routes.
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);
app.use("/api/comment", commentRoutes);

// Local development: serve the React frontend build.
// Vercel should serve frontend static assets separately.
if (process.env.VERCEL !== "1") {
  const clientDistPath = path.join(projectRoot, "client", "dist");

  app.use(express.static(clientDistPath));

  // SPA fallback for local frontend routes.
  app.get(/.*/, (req, res, next) => {
    if (req.path.startsWith("/api/")) {
      return next();
    }

    res.sendFile(
      path.join(clientDistPath, "index.html"),
      (error) => {
        if (error) {
          next(error);
        }
      }
    );
  });
}

// Handle unknown API routes.
app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.originalUrl}`,
  });
});

// Global error-handling middleware.
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || "Internal Server Error",
  });
});

// Local development only.
// Vercel imports the exported Express application.
if (process.env.VERCEL !== "1") {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}!`);
  });
}

// Export Express app for Vercel.
export default app;
