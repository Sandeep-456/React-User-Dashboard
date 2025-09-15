import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-800 shadow-current mb-5">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-indigo-600">
          User Dashboard
        </Link>
        <nav>
          <Link to="/" className="text-sm ml-4">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
