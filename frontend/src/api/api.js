import axios from "axios";

export async function correctGrammar(text, tone = "neutral") {
  const response = await axios.post("http://localhost:5000/api/grammar", {
    text,
    tone,
  });
  return response.data.corrected;
}
