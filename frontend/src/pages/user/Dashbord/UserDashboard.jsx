import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function UserDashboard() {
  const navigate = useNavigate();

  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  // Protected route: redirect to login if user not logged in
  useEffect(() => {
    if (!user || !token) {
      navigate("/user/login", { replace: true });
    }
  }, [user, token, navigate]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/user/login", { replace: true });
  };

  const cards = [
    { title: "Browse Books", color: "from-blue-400 to-blue-600", link: "/user/books" },
    { title: "Borrow History", color: "from-green-400 to-green-600", link: "/user/borrow-history" },
    { title: "Notifications", color: "from-red-400 to-red-600", link: "/user/notifications" },
    { title: "Wishlist", color: "from-purple-400 to-purple-600", link: "/user/wishlist" },
    { title: "Rate Books", color: "from-pink-400 to-pink-600", link: "/user/rating" },
    { title: "Profile", color: "from-yellow-400 to-yellow-600", link: "/user/profile" },
    { title: "Dashboard Stats", color: "from-orange-400 to-orange-600", link: "/user/stats" },
    { title: "Borrow a Book", color: "from-teal-400 to-teal-600", link: "/user/book/1/borrow", sub: "(Dynamic Book ID)" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      
      {/* NAVBAR */}
      <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-800">📚 User Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto p-6 mt-4">
        
        {/* Welcome Card */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-6">
          <h2 className="text-xl font-semibold text-gray-700">
            Welcome, <span className="text-blue-600">{user?.email || "Guest"}</span>
          </h2>
        </div>

        {/* DASHBOARD CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((c, idx) => (
            <Link key={idx} to={c.link}>
              <div
                className={`bg-gradient-to-r ${c.color} p-6 rounded-xl text-center cursor-pointer 
                text-white font-semibold shadow-lg transform hover:scale-105 hover:shadow-2xl 
                transition-all duration-300`}
              >
                <h3 className="text-lg">{c.title}</h3>
                {c.sub && <p className="text-xs opacity-80 mt-1">{c.sub}</p>}
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
