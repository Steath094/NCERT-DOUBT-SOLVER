import { useState } from "react";

export default function UploadBook() {
  const [file, setFile] = useState(null);
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file || !grade || !subject) {
      setStatus("Please select file, grade and subject");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("grade", grade);
    formData.append("subject", subject);

    setStatus("Uploading and processing...");

    try {
      const res = await fetch(
        "http://localhost:5000/api/ingest/book",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setStatus("✅ Book uploaded successfully!");
    } catch (err) {
      setStatus("❌ Upload failed. Check backend logs.");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">
        Upload NCERT Book
      </h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3"
      />

      <select
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
        className="w-full border p-2 mb-3"
      >
        <option value="">Select Grade</option>
        {[6,7,8,9,10].map((g) => (
          <option key={g} value={g}>Class {g}</option>
        ))}
      </select>

      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border p-2 mb-4"
      >
        <option value="">Select Subject</option>
        <option value="Science">Science</option>
        <option value="Maths">Maths</option>
        <option value="History">History</option>
      </select>

      <button
        onClick={handleUpload}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Upload Book
      </button>

      {status && (
        <p className="mt-4 text-sm">{status}</p>
      )}
    </div>
  );
}
