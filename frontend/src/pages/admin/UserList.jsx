import React, { useState, useEffect, useRef } from "react";

const UserList = () => {
  const [users, setUsers] = useState([
    { _id: 1, name: "John Doe", email: "john@example.com", role: "Student" },
    { _id: 2, name: "Jane Smith", email: "jane@example.com", role: "Student" },
    { _id: 3, name: "Admin User", email: "admin@example.com", role: "Admin" },
  ]);

  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [editId, setEditId] = useState(null);

  const [search, setSearch] = useState("");
  const formRef = useRef(null);

  // Smooth scroll to form when editing
  useEffect(() => {
    if (editId !== null) {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [editId]);

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit (Add / Update)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (form.name.trim() === "" || form.email.trim() === "" || form.role === "") {
      alert("All fields are required!");
      return;
    }

    // Update user
    if (editId !== null) {
      setUsers(
        users.map((user) =>
          user._id === editId ? { ...user, ...form } : user
        )
      );
      setEditId(null);
    } else {
      // Add user
      const newUser = {
        _id: Date.now(),
        ...form,
      };
      setUsers([...users, newUser]);
    }

    setForm({ name: "", email: "", role: "" });
  };

  // Delete user
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user._id !== id));
    }
  };

  // Edit user
  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, role: user.role });
    setEditId(user._id);
  };

  // Filter users by search
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow">
          User Management Dashboard
        </h1>
        <p className="text-gray-500 mt-2">Manage Users with Add, Edit & Delete</p>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, email, role..."
          className="w-full p-3 rounded-xl border shadow-sm focus:ring-2 focus:ring-blue-400 transition"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FORM */}
      <div
        ref={formRef}
        className="backdrop-blur-xl bg-white/60 border border-gray-200 p-6 rounded-2xl shadow-xl mb-8 transition duration-300"
      >
        <h2 className="text-xl font-bold mb-4 text-gray-700">
          {editId ? "✏️ Edit User" : "➕ Add New User"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="border p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400"
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Role</option>
            <option value="Student">Student</option>
            <option value="Admin">Admin</option>
          </select>

          <button
            type="submit"
            className="col-span-1 sm:col-span-3 mt-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:opacity-90 transition shadow-lg"
          >
            {editId ? "Update User" : "Add User"}
          </button>
        </form>
      </div>

      {/* USER TABLE */}
      <div className="overflow-hidden rounded-2xl shadow-lg">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-semibold">Name</th>
              <th className="py-3 px-4 text-left font-semibold">Email</th>
              <th className="py-3 px-4 text-left font-semibold">Role</th>
              <th className="py-3 px-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user._id}
                className={`border-b hover:bg-gray-50 transition ${
                  editId === user._id ? "bg-yellow-100" : ""
                }`}
              >
                <td className="py-3 px-4">{user.name}</td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      user.role === "Admin" ? "bg-purple-600" : "bg-blue-600"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="py-3 px-4 flex space-x-3">
                  <button
                    onClick={() => handleEdit(user)}
                    className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && (
          <p className="text-center text-gray-500 py-4">No users found.</p>
        )}
      </div>
    </div>
  );
};

export default UserList;
