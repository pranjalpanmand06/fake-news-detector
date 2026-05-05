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
    } catch (err) {
      alert("Error checking news");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Fake News Detector</h2>

      <textarea
        rows={6}
        style={{ width: "100%" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter news..."
      />

      <br /><br />

      <button onClick={checkNews} disabled={loading}>
        {loading ? "Checking..." : "Check"}
      </button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <h3>
            {result.verdict === "True" ? "✅ True" : "❌ Fake"}
          </h3>
          <p>Confidence: {result.confidence}%</p>
        </div>
      )}
    </div>
  );
}