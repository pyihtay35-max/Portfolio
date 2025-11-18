import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import projectRoutes from "./routes/projectRoute.js";
import contactRoutes from "./routes/contactRoute.js";




dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// connect MongoDB
connectDB(process.env.MONGO_URI);

// basic route
app.get("/", (req, res) => {
  res.send("Portfolio API is running...");
});

// API routes
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
