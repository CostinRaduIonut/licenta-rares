"use client";
import React, { useEffect, useState } from "react";

interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function CardUsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingData, setEditingData] = useState<Partial<User>>({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("http://localhost:3000/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, [token]);

  const startEditing = (user: User) => {
    setEditingId(user.id);
    setEditingData({ ...user });
  };

  const handleChange = (field: keyof User, value: any) => {
    setEditingData((prev) => ({ ...prev, [field]: value }));
  };

  const saveChanges = async () => {
    if (editingId === null) return;

    try {
      const res = await fetch(`http://localhost:3000/users/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editingData),
      });

      const updated = await res.json();
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    } catch (err) {
      console.error(err);
    } finally {
      setEditingId(null);
    }
  };

  if (loading) return <div>Loading users...</div>;
  if (!users.length) return <div>No users found</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 border">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Username</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Role</th>
            <th className="px-4 py-2">Created At</th>
            <th className="px-4 py-2">Edit</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-4 py-2">{user.id}</td>

              {editingId === user.id ? (
                <>
                  <td className="px-2 py-1">
                    <input
                      value={editingData.username || ""}
                      onChange={(e) =>
                        handleChange("username", e.target.value)
                      }
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <input
                      type="email"
                      value={editingData.email || ""}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="border px-1 py-0.5 w-full"
                    />
                  </td>
                  <td className="px-2 py-1">
                    <select
                      value={editingData.role || "client"}
                      onChange={(e) => handleChange("role", e.target.value)}
                      className="border px-1 py-0.5 w-full"
                    >
                      <option value="admin">ADMIN</option>
                      <option value="client">CLIENT</option>
                      <option value="guest">GUEST</option>
                    </select>
                  </td>
                  <td className="px-4 py-2">
                    {new Date(user.createdAt).toLocaleString()}
                  </td>
                  <td className="px-2 py-1">
                    <button
                      onClick={saveChanges}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="px-4 py-2">{user.username}</td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.role}</td>
                  <td className="px-4 py-2">
                    {new Date(user.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => startEditing(user)}
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
