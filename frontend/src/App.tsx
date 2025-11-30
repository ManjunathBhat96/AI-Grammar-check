import { useState } from "react";
import { correctGrammar } from "./api/api";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCorrect = async () => {
    setLoading(true);
    const corrected = await correctGrammar(text);
    console.log('12311111', corrected);
    setResult(corrected);
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Grammar Corrector</h1>

      <textarea
        rows="8"
        style={{ width: "100%" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here..."
      />

      <button onClick={handleCorrect} disabled={loading}>
        {loading ? "Correcting..." : "Correct Grammar"}
      </button>

      <h3>Corrected Text:</h3>
      <p>{result}</p>
    </div>
  );
}

export default App;
