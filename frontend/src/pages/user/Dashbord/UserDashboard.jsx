import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiBookOpen, FiBook, FiSearch, FiUser } from "react-icons/fi";

export default function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!user || !token) {
      navigate("/user/login", { replace: true });
    }
  }, [user, token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/user/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* =============== SIDEBAR =============== */}
      <aside className="w-64 bg-black text-white px-5 py-8 flex flex-col fixed left-0 top-0 h-full">
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 bg-white rounded-full grid place-items-center mb-3">
            📚
          </div>

          <h2 className="text-xl font-bold">BookWorm</h2>
          <p className="text-xs tracking-widest">LIBRARY</p>
        </div>

        <nav className="space-y-4 text-gray-300">
          <p>Dashboard</p>
          <Link to="/user/books" className="block hover:text-white">
            Books
          </Link>

          <Link to="/user/borrow-history" className="block hover:text-white">
            My Borrowed Books
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto bg-red-500 hover:bg-red-600 transition text-sm px-4 py-2 rounded"
        >
          Logout
        </button>
      </aside>

      {/* =============== MAIN CONTENT =============== */}
      <main className="ml-64 p-6">

        {/* HEADER */}
        <header className="bg-white p-4 shadow rounded flex justify-between items-center">
          <div className="flex gap-3 items-center">
            <div className="bg-gray-200 p-2 rounded-full">
              <FiUser size={22} />
            </div>

            <div>
              <p className="font-semibold">
                {user?.name || "User"}
              </p>

              <span className="text-sm text-gray-500">
                {user?.email || "user@example.com"}
              </span>
            </div>
          </div>

          <div className="text-right text-sm">
            <p>11:16 AM</p>
            <p className="text-gray-500">Feb 2025</p>
          </div>
        </header>

        {/* ACTION CARDS */}
        <div className="mt-6 space-y-4">

          <Link
            to="/user/borrow-history"
            className="bg-white shadow rounded p-4 flex items-center gap-4"
          >
            <div className="bg-gray-200 p-3 rounded">
              <FiBookOpen size={22} />
            </div>

            <p className="font-medium">Your Borrowed Book List</p>
          </Link>

          <Link
            to="/user/returned"
            className="bg-white shadow rounded p-4 flex items-center gap-4"
          >
            <div className="bg-gray-200 p-3 rounded">
              <FiBook size={22} />
            </div>

            <p className="font-medium">Your Returned Book List</p>
          </Link>

          <Link
            to="/user/books"
            className="bg-white shadow rounded p-4 flex items-center gap-4"
          >
            <div className="bg-gray-200 p-3 rounded">
              <FiSearch size={22} />
            </div>

            <p className="font-medium">Let's browse books inventory</p>
          </Link>
        </div>

        {/* QUOTE + STATS */}
        <div className="mt-8 flex gap-6">

          {/* QUOTE */}
          <div className="bg-white shadow rounded p-6 flex-1">
            <p className="text-xl font-semibold leading-relaxed">
              "Embarking on the journey of reading fosters personal growth,
              nurturing a path towards excellence and the refinement of
              character."
            </p>
          </div>

          {/* STAT CARD */}
          <div className="bg-white shadow rounded p-6 w-80">
            <h3 className="font-semibold mb-4">Statistics</h3>

            <div className="flex justify-between mt-3">
              <span>Total Borrowed Books</span>
              <span className="font-bold">0</span>
            </div>

            <div className="flex justify-between mt-3">
              <span>Total Returned Books</span>
              <span className="font-bold">0</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
