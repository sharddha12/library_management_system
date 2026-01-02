import React from "react";
import { Bell, Check } from "lucide-react";

export default function NotificationItem({ notification, onMarkRead }) {
  return (
    <div
      className={`bg-white shadow rounded p-4 mb-4 border-t-4 ${
        notification.isRead ? "border-gray-300" : "border-blue-500"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 capitalize">
            <Bell size={18} /> {notification.type || "Notification"}
          </h3>

          <p className="text-gray-700 mt-1">{notification.message}</p>

          <p className="text-sm text-gray-400 mt-2">
            {new Date(notification.createdAt).toLocaleString()}
          </p>
        </div>

        {!notification.isRead && (
          <button
            onClick={() => onMarkRead(notification._id)}
            className="py-1 px-3 bg-green-500 text-white rounded hover:bg-green-600 flex items-center"
          >
            <Check size={16} className="mr-1" /> Mark as read
          </button>
        )}
      </div>
    </div>
  );
}
