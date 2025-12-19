// components/AdminNavbar.jsx
import { Link, useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>
      <div className="flex space-x-6">
        <Link to="/admin/dashboard" className="hover:text-gray-200">Dashboard</Link>
        <Link to="/admin/books" className="hover:text-gray-200">Books</Link>
        <Link to="/admin/users" className="hover:text-gray-200">Users</Link>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
