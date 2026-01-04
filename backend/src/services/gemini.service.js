const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateAnswer({ question, chunks }) {
  const context = chunks
    .map((c, i) => `Source ${i + 1}:\n${c.text}`)
    .join("\n\n");

  const prompt = `
You are an NCERT textbook assistant for school students.

RULES:
- Use ONLY the information in the Sources.
- If the answer is not present, say exactly:
  "I don't know based on NCERT textbooks."
- Do not use outside knowledge.
- Keep the answer simple and clear.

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
