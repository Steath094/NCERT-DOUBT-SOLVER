""# 📘 INSTRUCTIONS.md
## NCERT Doubt Solver — Complete Setup & Run Guide (Beginner Friendly)

This guide is written for **someone who has never run this project before**.
Follow the steps **in order**. Do not skip steps.

---

## 1️⃣ What This Project Does

- You upload **NCERT textbook PDFs**
- The system reads and indexes the book
- You ask questions
- It answers **only from NCERT**
- If the answer is not in the book, it says:
  **"I don't know based on NCERT textbooks."**

---

## 2️⃣ System Requirements (Install These First)

### ✅ Node.js
- Version: **18 or higher**
- Download: https://nodejs.org
- **Verify:**
  ```bash
  node -v
  npm -v
  ```

### ✅ Python
- Version: **3.9 or higher**
- Download: https://www.python.org/downloads/
- **⚠️ During installation:**
  - ✔ Check "Add Python to PATH"

- **Verify:**
  ```bash
  python --version
  pip --version
  ```

### ✅ MongoDB
- Required for storing chunks, metadata, and feedback.
- **Recommended:** MongoDB Compass
- Download: https://www.mongodb.com/try/download/compass
- **Make sure MongoDB server is running.**

### ✅ Qdrant (Vector Database)
- Required for semantic search.
- Download & install: https://qdrant.tech/documentation/quick-start/
- **Run Qdrant:**
  ```bash
  qdrant
  ```
- **Dashboard:** http://localhost:6333/dashboard

---

## 3️⃣ Project Structure Overview

```bash
ncert-doubt-solver/
│
├── frontend/        # React UI
├── backend/         # Node.js API
├── ai/              # Python retrieval & embeddings
│
├── INSTRUCTIONS.md
└── README.md
```

---

## 4️⃣ Environment Variables Setup

Create the following `.env` files.

### 📄 `backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ncert_doubt_solver
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

### 📄 `ai/.env`
```env
MONGO_URI=mongodb://localhost:27017/ncert_doubt_solver
QDRANT_HOST=localhost
QDRANT_PORT=6333
```

### 📄 `frontend/.env`
```env
VITE_API_BASE_URL=http://localhost:5000
```

---

## 5️⃣ Running the Project (Step-by-Step)

### Step 1: Start MongoDB
Ensure MongoDB server is running.

### Step 2: Start Qdrant
```bash
qdrant
```

### Step 3: Run Backend (Node.js)
```bash
cd backend
npm install
npm run dev
```
**Backend runs on:** http://localhost:5000

### Step 4: Run AI / Retrieval Service (Python)
```bash
cd ai
pip install -r requirements.txt
```
**Start the service:**
```bash
uvicorn embedding_service:app --host 0.0.0.0 --port 8001
```

### Step 5: Run Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
**Frontend runs on:** http://localhost:5173

---

## 6️⃣ IMPORTANT: Upload PDF First (Required)

You must upload NCERT PDFs before asking questions.

### Supported PDFs
- ✔ Text-based NCERT PDFs
- ❌ Scanned image PDFs (OCR not supported yet)

**Test:** If you can select text in the PDF, it is supported.

### Upload Flow
1. Open UI at http://localhost:5173
2. Go to **Upload PDF**
3. Select:
   - Grade (e.g. 8)
   - Subject (e.g. Science)
   - NCERT PDF
4. Click **Upload**
5. Wait until processing completes
6. You can now ask questions

---

## 7️⃣ Asking Questions

### Example:
**Question:**
```text
What is force?
```
**Expected:**
- Answer from NCERT
- Citation shown

### Out-of-scope example:
**Question:**
```text
Who is the Prime Minister of India?
```
**Response:**
```text
I don't know based on NCERT textbooks.
```

---

## 8️⃣ Feedback System

After each answer:
- Click 👍 if helpful
- Click 👎 if not helpful

Feedback is stored in MongoDB for evaluation.

---

## 9️⃣ Common Issues & Fixes

| Issue | Possible Fix |
| :--- | :--- |
| **❌ Empty answers** | ✔ Ensure PDF is uploaded<br>✔ Ensure Qdrant is running |
| **❌ Gemini API error** | ✔ Check API key<br>✔ Restart backend |
| **❌ No retrieval results** | ✔ Ensure AI service is running<br>✔ Check Qdrant dashboard |

---

## 🔚 Summary (Quick Checklist)

- [ ] Install Node, Python, MongoDB, Qdrant
- [ ] Create `.env` files
- [ ] Start MongoDB & Qdrant
- [ ] Run backend
- [ ] Run AI service
- [ ] Run frontend
- [ ] Upload NCERT PDF
- [ ] Ask questions

---

## 🎓 Final Note

This project is designed to:
- Avoid hallucinations
- Stay NCERT-only
- Be suitable for final-year evaluation
