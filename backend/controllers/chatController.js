import axios from "axios";

export const askGemini = async (req, res) => {
  try {
    const { question } = req.body;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ role: "user", parts: [{ text: question }] }],
        systemInstruction: {
          parts: [{ text: "You are a DSA chatbot, answer only coding/DSA related queries." }]
        }
      }
    );

    const answer = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

    res.json({ answer });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ message: "Gemini API error ❌" });
  }
};
