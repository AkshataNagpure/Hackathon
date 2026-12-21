
import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  ClipboardList,
  UserCheck,
  Truck,
  CheckCircle,
  X
} from "lucide-react";
import api from "../services/api";
import "./NotificationBell.css";
function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  // Get notifications from backend
  const fetchNotifications = async () => {
    try {
      const [notificationResponse, countResponse] =
        await Promise.all([
          api.get("/notifications"),
          api.get("/notifications/unread-count")
        ]);

      setNotifications(notificationResponse.data);
      setUnreadCount(countResponse.data);
    } catch (error) {
      console.error("Unable to fetch notifications:", error);
    }
  };

  // Load notifications and refresh every 15 seconds
  useEffect(() => {
    if (!localStorage.getItem("cleantrack_token")) return;

    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Mark one notification as read
  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      await fetchNotifications();
    } catch (error) {
      console.error("Unable to mark notification as read:", error);
    }
  };

  // Mark all notifications as read
  const markAllAsRead = async () => {
    try {
      setLoading(true);
      await api.put("/notifications/read-all");
      await fetchNotifications();
    } catch (error) {
      console.error("Unable to mark all as read:", error);
    } finally {
      setLoading(false);
    }
  };

  // Select icon according to notification type
  const getIcon = (type) => {
    switch (type) {
      case "NEW_COMPLAINT":
        return <ClipboardList size={18} />;

      case "COMPLAINT_ASSIGNED":
      case "TASK_ASSIGNED":
        return <UserCheck size={18} />;

      case "COLLECTION_STARTED":
        return <Truck size={18} />;

      case "COMPLAINT_RESOLVED":
      case "TASK_COMPLETED":
        return <CheckCircle size={18} />;

      default:
        return <Bell size={18} />;
    }
  };

  return (
    <div className="notification-wrapper">

      {/* Notification Bell */}
      <button
        className="notification-bell"
        onClick={() => {
          setShowDropdown(!showDropdown);
          if (!showDropdown) fetchNotifications();
        }}
        title="Notifications"
        type="button"
      >
        <Bell size={22} />

        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {showDropdown && (
        <div className="notification-dropdown">

          <div className="notification-header">
            <div>
              <h6>Notifications</h6>
              <small>{unreadCount} unread</small>
            </div>

            <div className="notification-header-actions">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  disabled={loading}
                  title="Mark all as read"
                  type="button"
                >
                  <CheckCheck size={18} />
                </button>
              )}

              <button
                onClick={() => setShowDropdown(false)}
                title="Close"
                type="button"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="notification-list">

            {notifications.length === 0 ? (
              <div className="notification-empty">
                <Bell size={30} />
                <p>No notifications yet</p>
                <small>We'll notify you when something happens.</small>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`notification-item ${
                    !notification.read ? "unread" : ""
                  }`}
                  onClick={() => {
                    if (!notification.read) {
                      markAsRead(notification.id);
                    }
                  }}
                >
                  <div className="notification-icon">
                    {getIcon(notification.type)}
                  </div>

                  <div className="notification-content">
                    <strong>
                      {notification.title || "CleanTrack Update"}
                    </strong>

                    <p>{notification.message}</p>

                    <small>{notification.createdAt}</small>
                  </div>

                  {!notification.read && (
                    <span className="unread-dot"></span>
                  )}
                </div>
              ))
            )}

          </div>

          {notifications.length > 0 && (
            <div className="notification-footer">
              <span>You're all caught up with CleanTrack updates!</span>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

export default NotificationBell;
