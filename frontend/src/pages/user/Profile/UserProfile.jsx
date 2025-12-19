// pages/user/UserProfile.jsx
import { Link } from "react-router-dom";
import { useState } from "react";
import { Camera } from "lucide-react";

export default function UserProfile() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("+1234567890");
  const [address, setAddress] = useState("Kathmandu, Nepal");
  const [membership] = useState("Active Member");

  const [image, setImage] = useState(null);

  const handleSave = () => {
    alert("✅ Profile updated successfully!");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">My Profile</h1>
          <Link to="/user/dashboard" className="text-blue-600 hover:underline">
            ← Back
          </Link>
        </div>

        {/* Profile Card */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mb-8">
          <div className="flex items-center gap-6">
            {/* Profile Image */}
            <div className="relative w-28 h-28">
              <img
                src={
                  image ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border shadow"
              />
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer shadow">
                <Camera size={18} />
                <input type="file" className="hidden" onChange={handleImageChange} />
              </label>
            </div>

            {/* Basic Info */}
            <div>
              <h2 className="text-xl font-semibold">{name}</h2>
              <p className="text-gray-600">{email}</p>

              <span className="mt-2 inline-block px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                {membership}
              </span>
            </div>
          </div>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold text-blue-600">12</h3>
            <p className="text-gray-600 text-sm">Total Borrowed</p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold text-yellow-600">2</h3>
            <p className="text-gray-600 text-sm">Active Books</p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow text-center">
            <h3 className="text-xl font-bold text-red-600">1</h3>
            <p className="text-gray-600 text-sm">Overdue</p>
          </div>
        </div>

        {/* Editable Form */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>

          <div className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-100 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-100 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-100 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:ring focus:ring-blue-100 outline-none"
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
