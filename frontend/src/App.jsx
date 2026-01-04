import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [status, setStatus] = useState("Checking backend...");

  useEffect(() => {
    axios.get("http://localhost:5000/api/health")
      .then(res => setStatus(res.data.status))
      .catch(() => setStatus("Backend not reachable"));
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold">NCERT Doubt Solver</h1>
        <p className="mt-2">Backend Status: {status}</p>
      </div>
    </div>
  );
}

export default App;
