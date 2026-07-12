import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import outfitsRouter from "./routes/outfits.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api/outfits", outfitsRouter);

// health check
app.get("/", (req, res) => {
    res.json({ message: "TMO API is running" });
});

app.listen(PORT, () => {
    console.log(`TMO backend running on http://localhost:${PORT}`);
});