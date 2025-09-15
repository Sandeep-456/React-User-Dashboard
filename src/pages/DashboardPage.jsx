import { useContext, useMemo, useState } from "react";
import { UserContext } from "../context/context.js";
import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";
import AddUserForm from "../components/AddUserForm";
import { FaSearch } from "react-icons/fa";

export default function DashboardPage() {
  const { users, loading, error, addUser } = useContext(UserContext);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        (u.name || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q)
    );
  }, [users, query]);

  return (
    <div className="space-y-6">
      <AddUserForm onAdd={addUser} />
      <div className="mt-8 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        <p className="text-2xl">Search user :</p>
        <div className="flex items-center w-98 space-x-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200 bg-gray-700 px-3 ">
          <FaSearch />
          <SearchBar value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {loading && <p className="text-center text-gray-300">Loading users...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}
