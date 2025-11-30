import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { correctGrammar } from "./utils/openai.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Grammar Backend Running123!");
});

app.post("/api/grammar", async (req, res) => {
  try {
    const { text } = req.body;

    const correctedText = await correctGrammar(text);

    res.json({ corrected: correctedText });

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error.message });
  }
});

// const PORT = 5000;
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`)
});
