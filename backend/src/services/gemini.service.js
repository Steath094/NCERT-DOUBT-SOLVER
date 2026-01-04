const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateAnswer({ question, chunks }) {
  const context = chunks
    .map((c, i) => `Source ${i + 1}:\n${c.text}`)
    .join("\n\n");

  const prompt = `
You are an NCERT textbook assistant for Indian school students (Grades 5–10).

STRICT RULES:
- Use ONLY the information from the Sources.
- Do NOT use outside knowledge.
- If the answer is not fully present in the Sources, reply exactly:
  "I don't know based on NCERT textbooks."
- Keep the answer simple and student-friendly.
- Do not exceed 4–5 sentences.
- Do not include examples unless present in the Sources.

FORMAT:
- Answer in plain text.
- Do NOT mention the word "source" in the answer.

Sources:
${context}

Question:
${question}

Answer:
`;


  const model = genAI.getGenerativeModel({
    model: "models/gemini-2.5-flash",
  });

  const result = await model.generateContent(prompt);
  return result.response.text().trim();
}

module.exports = { generateAnswer };
