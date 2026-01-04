📘 NCERT Doubt Solver — RAG-based Learning Assistant

A Retrieval-Augmented Generation (RAG) system that answers student doubts strictly from NCERT textbooks, preventing hallucinations and providing citations.

🔹 Problem Statement

Students often rely on AI tools that:

Hallucinate answers

Use non-NCERT sources

Provide incorrect or overly complex explanations

This project solves that by:

Restricting answers to NCERT content only

Returning “I don’t know” when the answer is not present

Providing source citations

Collecting student feedback for evaluation

🔹 Features

📚 NCERT-only knowledge boundary

🔍 Semantic search using Qdrant (vector DB)

🧠 Answer generation using Gemini 2.5 Flash

🚫 Hallucination control with strict fallback

📑 Source citations

👍👎 Feedback collection & evaluation

💻 Full-stack (Node + Python + React)

🔹 Tech Stack

Frontend

React

Tailwind CSS

Backend

Node.js + Express

MongoDB

AI / Retrieval

Sentence Transformers (embeddings)

Qdrant Vector Database

Gemini 2.5 Flash (LLM)

🔹 System Architecture
User
 ↓
React UI
 ↓
Node Backend (/api/chat)
 ↓
Retrieval Service (Qdrant + MongoDB)
 ↓
Gemini (context-grounded prompt)
 ↓
Answer + Citations

🔹 How It Works

User asks a question

System retrieves relevant NCERT chunks using vector similarity

Retrieved chunks are sent to Gemini

Gemini generates an answer only using those chunks

If insufficient context → fallback response

User can submit feedback

🔹 Example

Input

What is force?

Output

In physics, a force is an action that can change an object’s state of motion or shape.

📚 Source: Class 8 Science – NCERT

🔹 Future Scope

OCR support for scanned PDFs

Multilingual NCERT (Hindi / regional languages)

Chat history & personalization

Accuracy analytics dashboard