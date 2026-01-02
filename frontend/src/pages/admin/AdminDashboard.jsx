import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // <-- Import Link
import axios from "axios";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    books: 0,
    admins: 0,
    borrowed: 0,
    returned: 0,
  });

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const booksRes = await axios.get("http://localhost:5000/api/books");

        setStats({
          users: 8,
          books: booksRes.data.length,
          admins: 3,
          borrowed: 6,
          returned: 4,
        });
      } catch (err) {
        console.log(err);
      }
    };

    fetchStats();
  }, []);

  const chartData = {
    labels: ["Total Borrowed Books", "Total Returned Books"],
    datasets: [
      {
        data: [stats.borrowed, stats.returned],
        backgroundColor: ["#111827", "#6B7280"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* =================== SIDEBAR =================== */}
      <aside className="w-64 bg-black text-white p-6 flex flex-col fixed left-0 top-0 h-screen">
        <div className="mb-10">
          <h2 className="text-2xl font-bold">BookWorm</h2>
          <p className="text-sm tracking-widest">LIBRARY</p>
        </div>

        <nav className="space-y-4 text-gray-300">
          <Link to="/admin/dashboard" className="block hover:text-white">Dashboard</Link>
          <Link to="/admin/books" className="block hover:text-white">Books</Link>
          <Link to="/admin/catalog" className="block hover:text-white">Catalog</Link>
          <Link to="/admin/users" className="block hover:text-white">Users</Link>
          <Link to="/admin/add-admin" className="block hover:text-white">Add New Admin</Link>
        </nav>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 p-6 ml-64">
        {/* HEADER */}
        <div className="bg-white p-4 shadow rounded flex justify-between">
          <div>
            <p className="font-semibold">{user?.name || "Admin"}</p>
            <span className="text-sm text-gray-500">Admin</span>
          </div>

          <div className="text-right text-sm">
            <p>11:19 AM</p>
            <p className="text-gray-500">Feb 2025</p>
          </div>
        </div>

        {/* CHART + STAT CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="bg-white shadow rounded p-6 col-span-2 flex justify-center items-center">
            <div className="w-64 h-64">
              <Doughnut data={chartData} />
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white shadow rounded p-4">
              <p className="text-3xl font-bold">{stats.users}</p>
              <span className="text-gray-500 text-sm">Total User Base</span>
            </div>

            <div className="bg-white shadow rounded p-4">
              <p className="text-3xl font-bold">{stats.books}</p>
              <span className="text-gray-500 text-sm">Total Book Count</span>
            </div>

            <div className="bg-white shadow rounded p-4">
              <p className="text-3xl font-bold">{stats.admins}</p>
              <span className="text-gray-500 text-sm">Total Admin Count</span>
            </div>
          </div>
        </div>

        {/* QUOTE + PROFILE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-white shadow rounded p-6">
            <p className="text-xl font-semibold">
              "Embarking on the journey of reading fosters personal growth,
              nurturing a path towards excellence and the refinement of
              character."
            </p>
          </div>

          <div className="bg-white shadow rounded p-6 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200" />
            <div>
              <p className="font-semibold">{user?.name || "Admin User"}</p>
              <p className="text-sm text-gray-500">
                Welcome to your admin dashboard. Here you can manage everything
                and monitor the statistics.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
