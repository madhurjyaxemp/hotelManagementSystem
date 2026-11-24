import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import session from "express-session";

import { errorHandeler } from "./utils/routeErrore.js";
// imoorting routers
import authRouter from "./routes/authRoutes.js";

const app = express();
const PORT = 3000;

// Get the current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read JSON data send by the front end
app.use(express.json());

// Setting the session middlware
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60,
    },
  }),
);
// Serve front end files
app.use(express.static(path.join(__dirname, "public")));

// Test API route

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Hotel Mamagement System API is working",
  });
});

app.get("/api/visits", (req, res) => {
  req.session.visits = (req.session.visits || 0) + 1;
  res.json({ visits: req.session.visits });
});

app.use("/api/auth", authRouter);

// Error middleware
app.use(errorHandeler);
try {
  // connect to mongoose

  await connectDB();

  // Start the server only after the DB connection
  app.listen(PORT, () => {
    console.log(`Server is running at https://localhost:${PORT}`);
  });
} catch (error) {}
