import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Pure function (NO Express here)
export async function correctGrammar(text) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Correct the grammar of this sentence." },
      { role: "user", content: text }
    ],
  });

  return response.choices[0].message.content;
}
