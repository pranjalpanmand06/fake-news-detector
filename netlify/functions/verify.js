const OpenAI = require("openai");

exports.handler = async (event) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("API key missing");
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const { newsText } = JSON.parse(event.body);

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a fact-checking assistant. Respond only in JSON."
        },
        {
          role: "user",
          content: `Check if this news is true or fake:

"${newsText}"

Return ONLY:
{"verdict":"True/Fake","confidence":0-100}`
        }
      ]
    });

    const text = response.choices[0].message.content;

    const match = text.match(/\{[\s\S]*\}/);
    const parsed = match
      ? JSON.parse(match[0])
      : { verdict: "Uncertain", confidence: 50 };

    return {
      statusCode: 200,
      body: JSON.stringify(parsed)
    };

  } catch (err) {
    console.error("ERROR:", err.message);

    return {
      statusCode: 200,
      body: JSON.stringify({
        verdict: "Uncertain",
        confidence: 50,
        error: err.message
      })
    };
  }
};