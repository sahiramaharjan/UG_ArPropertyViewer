import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

function Notifications() {
//   const navigate = useNavigate();
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'new_property',
      title: 'New Property Added',
      message: 'A new luxury villa has been added in your area',
      timestamp: '2 hours ago',
      read: false,
      icon: '🏠'
    },
    {
      id: 2,
      type: 'price_drop',
      title: 'Price Drop Alert',
      message: 'The price of "Modern Apartment" has been reduced by 10%',
      timestamp: '5 hours ago',
      read: false,
      icon: '💰'
    },
    {
      id: 3,
      type: 'saved',
      title: 'Property Saved',
      message: 'You saved "Beachfront Villa" to your favorites',
      timestamp: '1 day ago',
      read: true,
      icon: '❤️'
    },
    {
      id: 4,
      type: 'update',
      title: 'App Update Available',
      message: 'Version 2.0 is now available with new AR features',
      timestamp: '2 days ago',
      read: true,
      icon: '🔔'
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Viewing Reminder',
      message: 'Your property viewing is scheduled for tomorrow at 3 PM',
      timestamp: '3 days ago',
      read: true,
      icon: '📅'
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-1">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-blue-600 text-sm font-semibold"
            >
              Mark all as read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-6 py-6">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="bg-gray-100 rounded-full p-8 mb-6">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Notifications</h3>
            <p className="text-gray-600 text-center">You're all caught up!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`bg-white rounded-2xl p-4 shadow-md transition-all ${
                  notification.read ? '' : 'border-l-4 border-blue-600'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`text-3xl p-3 rounded-xl ${
                    notification.read ? 'bg-gray-100' : 'bg-blue-50'
                  }`}>
                    {notification.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className={`font-bold text-gray-800 ${
                        notification.read ? '' : 'text-blue-600'
                      }`}>
                        {notification.title}
                      </h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        className="text-gray-400 hover:text-red-500 transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400">
                      {notification.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;