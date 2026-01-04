import { BrowserRouter, Routes, Route } from "react-router-dom";
import Chat from "./components/Chat";
import UploadBook from "./components/UploadBook";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Chat />} />
        <Route path="/upload" element={<UploadBook />} />
      </Routes>
    </BrowserRouter>
  );
}
