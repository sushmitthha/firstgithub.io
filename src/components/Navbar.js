import React, { useEffect, useState , useRef} from 'react';
import sclogo from "./sclogo.png";

const Navbar = () => {

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef(null);

  // Sample notifications - in a real app, these would come from an API
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Your loan application has been approved!", time: "2 hours ago", read: false },
    { id: 2, message: "There is an update on your application", time: "5 hours ago", read: false },
    { id: 3, message: "Your document verification is complete", time: "2 days ago", read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };


  

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top mb-2">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="/">
            <img
              src={sclogo}
              alt="Standard Chartered"
              style={{ height: '40px', marginRight: '10px' }}
            />
          </a>        

          <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <a className="nav-link px-3" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3" href="#loans">
                 Loan Types
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3" href="#contact">
                  How it Works
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3" href="#contact">
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link px-3" href="#contact">
                  Contact
                </a>
              </li>

              <li className="nav-item ms-lg-3 position-relative" ref={notificationRef}>
                <button 
                  className="btn btn-link nav-link px-3 position-relative"
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  aria-label="Notifications"
                >
                  <i className="bi bi-bell fs-5"></i>
                  {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                  )}
                </button>

                {isNotificationOpen && (
                  <div className="notification-dropdown">
                    <div className="notification-header">
                      <h6 className="mb-0">Notifications</h6>
                      {unreadCount > 0 && (
                        <button 
                          className="btn btn-sm btn-link text-primary p-0"
                          onClick={markAllAsRead}
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="notification-list">
                      {notifications.length === 0 ? (
                        <div className="notification-empty">
                          <i className="bi bi-bell-slash fs-3 text-muted"></i>
                          <p className="text-muted mb-0 mt-2">No notifications</p>
                        </div>
                      ) : (
                        notifications.map(notification => (
                          <div 
                            key={notification.id}
                            className={`notification-item ${!notification.read ? 'unread' : ''}`}
                            onClick={() => markAsRead(notification.id)}
                          >
                            <div className="d-flex">
                              <div className="notification-icon">
                                <i className="bi bi-info-circle"></i>
                              </div>
                              <div className="flex-grow-1">
                                <p className="mb-1">{notification.message}</p>
                                <small className="text-muted">{notification.time}</small>
                              </div>
                              {!notification.read && (
                                <div className="unread-indicator"></div>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    
                  </div>
                )}
              </li>

              <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
                <a href="/login" className="btn btn-outline-primary rounded-pill px-4">
                 Login / Sign Up
                </a>
              </li>
              
            </ul>
          </div>
        
      </nav>

      <style>{`
        .navbar {
          padding: 0.6rem 0;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .navbar-transparent {
          background: rgba(255, 255, 255, 0.95);
        }

        .nav-link {
          color: #495057;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link:hover {
          color: #0d6efd;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 50%;
          background-color: #0d6efd;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover::after {
          width: 80%;
        }

        .navbar-brand {
          font-size: 1.2rem;
          color: #0d6efd;
          transition: transform 0.3s ease;
        }

        .navbar-brand:hover {
          transform: scale(1.05);
        }

        /* Notification Badge */
        .notification-badge {
          position: absolute;
          top: -5px;
          right: 5px;
          background: #dc3545;
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          font-size: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        /* Notification Dropdown */
        .notification-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 360px;
          max-width: 90vw;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          z-index: 1000;
          animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .notification-header {
          padding: 15px 20px;
          border-bottom: 1px solid #e9ecef;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .notification-list {
          max-height: 400px;
          overflow-y: auto;
        }

        .notification-item {
          padding: 15px 20px;
          border-bottom: 1px solid #f1f3f5;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .notification-item:hover {
          background-color: #f8f9fa;
        }

        .notification-item.unread {
          background-color: #e7f3ff;
        }

        .notification-item.unread:hover {
          background-color: #d0e8ff;
        }

        .notification-icon {
          width: 40px;
          height: 40px;
          background: #e7f3ff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 12px;
          color: #0d6efd;
          flex-shrink: 0;
        }

        .unread-indicator {
          width: 8px;
          height: 8px;
          background: #0d6efd;
          border-radius: 50%;
          margin-left: 8px;
          flex-shrink: 0;
        }

        .notification-empty {
          padding: 40px 20px;
          text-align: center;
        }

        .notification-footer {
          padding: 12px 20px;
          border-top: 1px solid #e9ecef;
          text-align: center;
        }

        .notification-footer a {
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
        }

        @media (max-width: 991px) {
          .navbar-collapse {
            background: white;
            padding: 20px;
            margin-top: 15px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          }

          .nav-link::after {
            display: none;
          }

          .notification-dropdown {
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            width: calc(100% - 40px);
          }
        }

        /* Custom scrollbar for notification list */
        .notification-list::-webkit-scrollbar {
          width: 6px;
        }

        .notification-list::-webkit-scrollbar-track {
          background: #f1f3f5;
        }

        .notification-list::-webkit-scrollbar-thumb {
          background: #adb5bd;
          border-radius: 3px;
        }

        .notification-list::-webkit-scrollbar-thumb:hover {
          background: #868e96;
        }
      `}</style>

    </>
  );
};

export default Navbar;