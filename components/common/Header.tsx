
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../hooks/useAppContext';
import { Language } from '../../types';
import { Icon } from './Icon';

const formatTimeAgo = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) {
      return Math.floor(interval) + " years ago";
    }
    interval = seconds / 2592000;
    if (interval > 1) {
      return Math.floor(interval) + " months ago";
    }
    interval = seconds / 86400;
    if (interval > 1) {
      return Math.floor(interval) + " days ago";
    }
    interval = seconds / 3600;
    if (interval > 1) {
      return Math.floor(interval) + " hours ago";
    }
    interval = seconds / 60;
    if (interval > 1) {
      return Math.floor(interval) + " minutes ago";
    }
    return "just now";
};


const Header: React.FC = () => {
    const { 
      language, setLanguage, 
      isAdminLoggedIn, logoutAdmin, 
      isUserLoggedIn, currentUser, logoutUser, openAuthModal,
      notificationPermission, requestNotificationPermission,
      adminNotifications, markAdminNotificationAsRead, markAllAdminNotificationsAsRead, 
      userNotifications, markUserNotificationAsRead, markAllUserNotificationsAsRead,
      setActiveAdminPage
    } = useAppContext();
    const location = useLocation();
    const navigate = useNavigate();

    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const notificationRef = useRef<HTMLDivElement>(null);
    const [isUserNotificationsOpen, setIsUserNotificationsOpen] = useState(false);
    const userNotificationRef = useRef<HTMLDivElement>(null);

    const unreadAdminCount = adminNotifications.filter(n => !n.isRead).length;

    const currentUserNotifications = useMemo(() => {
        if (!currentUser) return [];
        return userNotifications.filter(n => n.userId === currentUser.id);
    }, [userNotifications, currentUser]);

    const unreadUserCount = currentUserNotifications.filter(n => !n.isRead).length;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
                setIsNotificationOpen(false);
            }
            if (userNotificationRef.current && !userNotificationRef.current.contains(event.target as Node)) {
                setIsUserNotificationsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
      logoutUser();
      navigate('/');
    }
    
    const handleAdminNotificationClick = (notificationId: string) => {
        markAdminNotificationAsRead(notificationId);
        setActiveAdminPage('bookings');
        setIsNotificationOpen(false);
    }
    
    const handleUserNotificationClick = (notificationId: string) => {
        markUserNotificationAsRead(notificationId);
        setIsUserNotificationsOpen(false);
        navigate('/profile');
    };

    if (location.pathname.startsWith('/admin')) {
        return (
             <header className="bg-white shadow-md sticky top-0 z-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-end h-16">
                        {isAdminLoggedIn && (
                             <div className="flex items-center space-x-6">
                                <div className="relative" ref={notificationRef}>
                                    <button onClick={() => setIsNotificationOpen(prev => !prev)} className="relative text-gray-600 hover:text-orange-600 focus:outline-none" aria-label={`Notifications (${unreadAdminCount} unread)`}>
                                        <Icon name="bell" className="w-6 h-6" />
                                        {unreadAdminCount > 0 && (
                                            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                                {unreadAdminCount}
                                            </span>
                                        )}
                                    </button>
                                    {isNotificationOpen && (
                                        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-20 border">
                                            <div className="py-2 px-4 border-b flex justify-between items-center bg-gray-50">
                                                <h3 className="font-bold text-gray-700">Notifications</h3>
                                                {adminNotifications.length > 0 && unreadAdminCount > 0 && <button onClick={markAllAdminNotificationsAsRead} className="text-xs text-orange-600 hover:underline">Mark all as read</button>}
                                            </div>
                                            <div className="max-h-96 overflow-y-auto">
                                                {adminNotifications.length > 0 ? adminNotifications.map(notif => (
                                                    <button key={notif.id} onClick={() => handleAdminNotificationClick(notif.id)} className={`w-full text-left p-4 border-b hover:bg-gray-50 ${!notif.isRead ? 'bg-orange-50/50' : ''}`}>
                                                        <p className="text-sm text-gray-800">{notif.message}</p>
                                                        <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(notif.timestamp)}</p>
                                                    </button>
                                                )) : (
                                                    <p className="p-4 text-sm text-gray-500 text-center">No new notifications.</p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <button 
                                    onClick={logoutAdmin}
                                    className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors"
                                >
                                    Logout
                                </button>
                             </div>
                        )}
                    </div>
                </div>
            </header>
        )
    }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 flex-shrink-0">
                 <svg viewBox="0 0 64 64" className="text-orange-600">
                  <rect x="4" y="20" width="56" height="40" rx="2" fill="currentColor" fillOpacity="0.7" />
                  <path d="M4 20 H 60" stroke="currentColor" strokeWidth="3" />
                  <path d="M22,12 a10,8 0 0,1 20,0" fill="currentColor" />
                  <path d="M32,4 a4,4 0 1,1 0,8 a4,4 0 1,1 0,-8" fill="currentColor" />
                  <path d="M14,24 c10,12 10,24 0,36" fill="none" stroke="currentColor" strokeWidth="3" strokeOpacity="0.8" />
                  <path d="M50,24 c-10,12 -10,24 0,36" fill="none" stroke="currentColor" strokeWidth="3" strokeOpacity="0.8" />
                </svg>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-2xl font-bold text-orange-600 tracking-wide">Mandap</span>
                <span className="text-xl font-bold text-orange-600 tracking-wide">Book</span>
              </div>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
              <Link to="/search" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">Find Venues</Link>
              <Link to="/contact" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">Contact Us</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
                <select 
                    value={language} 
                    onChange={(e) => setLanguage(e.target.value as Language)}
                    className="appearance-none bg-transparent border border-gray-300 rounded-md py-1 pl-2 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500"
                >
                    <option value={Language.EN}>English</option>
                    <option value={Language.MR}>मराठी</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <Icon name="chevron-down" className="w-4 h-4" />
                </div>
            </div>
            {isUserLoggedIn && currentUser ? (
                <div className="flex items-center space-x-4">
                     <div className="relative" ref={userNotificationRef}>
                        <button onClick={() => setIsUserNotificationsOpen(prev => !prev)} className="relative text-gray-600 hover:text-orange-600 focus:outline-none" aria-label={`Notifications (${unreadUserCount} unread)`}>
                            <Icon name="bell" className="w-6 h-6" />
                            {unreadUserCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                    {unreadUserCount}
                                </span>
                            )}
                        </button>
                        {isUserNotificationsOpen && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl overflow-hidden z-20 border">
                                <div className="py-2 px-4 border-b flex justify-between items-center bg-gray-50">
                                    <h3 className="font-bold text-gray-700">My Notifications</h3>
                                    {currentUserNotifications.length > 0 && unreadUserCount > 0 && <button onClick={() => markAllUserNotificationsAsRead(currentUser.id)} className="text-xs text-orange-600 hover:underline">Mark all as read</button>}
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {currentUserNotifications.length > 0 ? currentUserNotifications.map(notif => (
                                        <button key={notif.id} onClick={() => handleUserNotificationClick(notif.id)} className={`w-full text-left p-4 border-b hover:bg-gray-50 ${!notif.isRead ? 'bg-orange-50/50' : ''}`}>
                                            <p className="text-sm text-gray-800">{notif.message}</p>
                                            <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(notif.timestamp)}</p>
                                        </button>
                                    )) : (
                                        <p className="p-4 text-sm text-gray-500 text-center">You have no notifications.</p>
                                    )}
                                </div>
                                {notificationPermission === 'default' && (
                                    <div className="p-3 border-t bg-gray-50">
                                        <button onClick={requestNotificationPermission} className="w-full text-center text-sm font-semibold text-orange-600 hover:text-orange-800">
                                            Enable Push Notifications
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                     <Link to="/profile" title="My Profile">
                        <Icon name="user-circle" className="w-8 h-8 text-gray-600 hover:text-orange-600 cursor-pointer" />
                    </Link>
                    <button onClick={handleLogout} className="text-sm text-gray-600 hover:text-orange-600">Logout</button>
                </div>
            ) : (
                <div className="flex items-center space-x-2">
                    <button onClick={() => openAuthModal('login')} className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Login
                    </button>
                    <button onClick={() => openAuthModal('signup')} className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 transition-colors">
                        Sign Up
                    </button>
                </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
