import { Link } from "react-router-dom";
export default function UserCard({ user }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
      <div>
        <h3 className="font-semibold text-xl text-white mb-1">{user.name}</h3>
        <p className="text-gray-300 text-sm mb-1">{user.email}</p>
        <p className="text-gray-300 text-sm">{user.phone}</p>
      </div>
      <div className="mt-4">
        <Link
          to={`/users/${user.id}`}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors duration-300"
        >
          View details →
        </Link>
      </div>
    </div>
  );
}