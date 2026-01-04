import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex gap-6">
      <Link to="/" className="hover:underline">
        Chat
      </Link>
      <Link to="/upload" className="hover:underline">
        Upload Book
      </Link>
    </nav>
  );
}
