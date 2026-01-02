import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bell, Check } from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("You are not logged in");
        setLoading(false);
        return;
      }

      const res = await axios.get("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });

      setNotifications(res.data);
    } catch (err) {
      setError("Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await axios.put(
        `http://localhost:5000/api/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold flex items-center mb-4">
        <Bell className="mr-2" /> Notifications
      </h2>

      {notifications.length === 0 ? (
        <p>No notifications available</p>
      ) : (
        <div className="grid gap-4">
          {notifications.map((notification) => (
            <div
              key={notification._id}
              className={`p-4 rounded border ${
                notification.isRead ? "bg-gray-100" : "bg-blue-50"
              }`}
            >
              <h3 className="font-semibold capitalize">
                {notification.type}
              </h3>
              <p>{notification.message}</p>

              {!notification.isRead && (
                <button
                  onClick={() => markAsRead(notification._id)}
                  className="mt-2 bg-green-600 text-white px-3 py-1 rounded flex items-center"
                >
                  <Check size={14} className="mr-1" /> Mark as read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
