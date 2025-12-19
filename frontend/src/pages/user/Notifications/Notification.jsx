// src/components/pages/user/Notifications/Notifications.jsx
import { Link } from "react-router-dom";
import NotificationItem from "./NotificationItem";

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      title: "Book Due Reminder",
      message: "The book '1984' is due tomorrow. Please return it to avoid fines.",
      date: "2025-11-12",
      read: false,
    },
    {
      id: 2,
      title: "Book Returned",
      message: "You successfully returned 'The Great Gatsby'.",
      date: "2025-10-20",
      read: true,
    },
    {
      id: 3,
      title: "New Book Added",
      message: "A new book 'The Alchemist' has been added to the library.",
      date: "2025-10-05",
      read: true,
    },
    {
      id: 4,
      title: "Overdue Notice",
      message: "The book 'To Kill a Mockingbird' is overdue. Please return it as soon as possible.",
      date: "2025-09-28",
      read: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Notifications</h1>
          <Link to="/user/dashboard" className="text-blue-600 hover:underline">
            ← Back
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          {notifications.length > 0 ? (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
              />
            ))
          ) : (
            <p className="text-gray-500 text-center">No notifications yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
