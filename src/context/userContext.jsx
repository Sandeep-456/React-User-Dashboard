import React, { useState, useEffect } from "react";
import * as userService from "../api/userService";
import { UserContext } from "./context.js";

export default function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (user) => {
    // call API (will return created object) but also update local state for the UI
    const created = await userService.createUser(user);
    // ensure created has unique id; JSONPlaceholder returns an id
    setUsers((prev) => [created, ...prev]);
    return created;
  };

  const getUser = (id) => users.find((u) => String(u.id) === String(id));

  return (
    <UserContext.Provider
      value={{ users, loading, error, loadUsers, addUser, getUser }}
    >
      {children}
    </UserContext.Provider>
  );
}
