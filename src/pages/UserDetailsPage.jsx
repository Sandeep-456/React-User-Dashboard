import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { UserContext } from "../context/context.js";
import * as userService from "../api/userService";

export default function UserDetailsPage() {
  const { id } = useParams();
  const { getUser } = useContext(UserContext);
  const [user, setUser] = useState(getUser(id) || null);
  const [loading, setLoading] = useState(!user);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) return;
    const load = async () => {
      setLoading(true);
      try {
        const data = await userService.fetchUserById(id);
        setUser(data);
      } catch {
        setError("Unable to load user details");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, user]);

  if (loading) return <p className="text-center text-gray-300">Loading user...</p>;
  if (error) return <p className="text-center text-red-400">{error}</p>;
  if (!user) return <p className="text-center text-gray-300">User not found</p>;

  const DetailItem = ({ label, value }) => (
    <p className="mb-2">
      <strong className="font-medium text-gray-300">{label}:</strong>{" "}
      <span className="text-gray-400">{value}</span>
    </p>
  );

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 border-b pb-3 border-gray-700">
        {user.name}
      </h2>
      <div className="space-y-2">
        <DetailItem label="Email" value={user.email} />
        <DetailItem label="Phone" value={user.phone} />
        <DetailItem label="Website" value={user.website} />

        {user.company && (
          <DetailItem label="Company" value={user.company.name} />
        )}
        {user.address && (
          <DetailItem
            label="Address"
            value={`${user.address.suite}, ${user.address.street}, ${user.address.city} - ${user.address.zipcode}`}
          />
        )}
      </div>
    </div>
  );
}
