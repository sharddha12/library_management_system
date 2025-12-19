import React, { useEffect, useState } from "react";
import { BookOpen, Heart, Bell } from "lucide-react";
import axios from "axios";

export default function DashboardStats() {
  const [stats, setStats] = useState({
    borrowed: 0,
    wishlist: 0,
    notifications: 0,
  });

  const [loading, setLoading] = useState(true);

  // --------------------------
  // 📌 Fetch Data from Backend
  // --------------------------
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Borrowed books count
        const borrowRes = await axios.get("/api/user/borrow-history");
        const borrowed = borrowRes.data.length;

        // Wishlist
        const wishlistRes = await axios.get("/api/user/wishlist");
        const wishlist = wishlistRes.data.length;

        // Notifications
        const notifRes = await axios.get("/api/user/notifications");
        const notifications = notifRes.data.length;

        // Update state
        setStats({ borrowed, wishlist, notifications });
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-xl font-semibold text-gray-600">
        Loading stats...
      </div>
    );
  }

  // ------------------------------
  // 📌 Stats Card Configuration
  // ------------------------------
  const cards = [
    {
      label: "Borrowed Books",
      value: stats.borrowed,
      icon: <BookOpen size={32} />,
      color: "from-blue-100 to-blue-200",
    },
    {
      label: "Wishlist Books",
      value: stats.wishlist,
      icon: <Heart size={32} />,
      color: "from-purple-100 to-purple-200",
    },
    {
      label: "Notifications",
      value: stats.notifications,
      icon: <Bell size={32} />,
      color: "from-yellow-100 to-yellow-200",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {cards.map((card, i) => (
        <div
          key={i}
          className={`bg-gradient-to-br ${card.color} 
            p-6 rounded-xl shadow-xl border border-white/40 
            hover:scale-105 hover:shadow-2xl transition 
            duration-300 cursor-pointer`}
        >
          <div className="flex justify-center mb-3 text-gray-700">
            {card.icon}
          </div>

          <h3 className="text-lg font-semibold text-gray-700 text-center">
            {card.label}
          </h3>

          <p className="text-4xl font-bold text-center text-gray-900 mt-2">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
