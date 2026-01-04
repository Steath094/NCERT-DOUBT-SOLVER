const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateAnswer({ question, chunks }) {
  const context = chunks
    .map((c, i) => `Source ${i + 1}:\n${c.text}`)
    .join("\n\n");

  const prompt = `
You are an NCERT textbook assistant for Indian school students (Grades 5–10).

STRICT RULES:
- Use ONLY the information present or clearly implied in the Sources.
- Do NOT use outside knowledge.
- You MAY rephrase, summarize, or infer simple definitions if the concept is clearly described in the Sources.
- If the question cannot be answered even after summarizing or inferring from the Sources, reply exactly:
  "I don't know based on NCERT textbooks."
- Keep the answer simple, factual, and student-friendly.
- Limit the answer to 3–5 sentences.
- Do NOT add examples unless they appear in the Sources.

FORMAT:
- Answer in plain text only.
- Do NOT mention the word "source" or refer to the Sources explicitly.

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
  return result?.response?.text().trim();
}

module.exports = { generateAnswer };
