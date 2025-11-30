import express from "express";
import { correctGrammar } from "../utils/openai.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { text, tone } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const correctedText = await correctGrammar(text, tone);

    res.json({ success: true, correctedText });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
