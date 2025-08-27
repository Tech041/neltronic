import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import userAuthRouter from "./routes/user.auth.js";
const app = express();

// Middlewares
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());
app.use(cookieParser());

// DB
connectDB();

// Port
const PORT = process.env.PORT || 8000;

// Root route
app.use("/api/users", userAuthRouter);
app.get("/", (req, res) => {
  res.send("API IS WORKING!");
});
app.listen(PORT, () => {
  console.log("Server running on port:", PORT);
});
