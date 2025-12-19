// src/components/pages/user/Notifications/NotificationItem.jsx
import React from "react";

export default function NotificationItem({ notification }) {
  return (
    <div
      className={`p-4 rounded-lg shadow-sm border mb-3 transition ${
        notification.read
          ? "bg-gray-50 border-gray-200"
          : "bg-blue-50 border-blue-200"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-gray-800">{notification.title}</h3>
          <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
        </div>
        <span className="text-xs text-gray-500">
          {new Date(notification.date).toLocaleDateString()}
        </span>
      </div>

      {!notification.read && (
        <span className="mt-2 inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded">
          New
        </span>
      )}
    </div>
  );
}
