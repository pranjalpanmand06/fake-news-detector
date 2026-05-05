import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkNews = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/.netlify/functions/verify", {
        method: "POST",
        body: JSON.stringify({ newsText: text })
      });

      const data = await res.json();
      setResult(data);
    } catch {
      alert("Error analyzing news");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">🛡️ Fake News Detector</h1>

        <textarea
          className="textarea"
          placeholder="Paste your news here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="button" onClick={checkNews}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {result && (
          <div className="result">
            <h2 style={{
              color: result.verdict === "True" ? "#4ade80" : "#f87171"
            }}>
              {result.verdict === "True" ? "✅ Real News" : "❌ Fake News"}
            </h2>

            <div className="bar">
              <div
                className="fill"
                style={{
                  width: `${result.confidence}%`,
                  background:
                    result.verdict === "True"
                      ? "#4ade80"
                      : "#f87171"
                }}
              />
            </div>

            <p style={{ marginTop: "10px" }}>
              Confidence: {result.confidence}%
            </p>
          </div>
        )}
      </div>
    </div>
  );
}