import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Venue, Booking, Language, User, Review, AdminNotification, AdminPage, UserNotification } from '../types';
import { MOCK_VENUES, MOCK_BOOKINGS, MOCK_USERS } from '../services/mockData';

// This is a VAPID public key.
// In a real application, you would generate your own VAPID keys
// and store the public key here and the private key on your server.
const VAPID_PUBLIC_KEY = 'BPIzC1ZQ-s6Y_M-nJz2-t3X8zS6w7w2VzYt8g-q6z_V1nJ2yL3rF5s-jC8gQ7fW-eR4kYtP6hJ9uA';

function urlBase64ToUint8Array(base64String: string) {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

interface LoginCredentials {
  email: string;
  password?: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  isUserLoggedIn: boolean;
  currentUser: User | null;
  loginUser: (credentials: LoginCredentials) => boolean;
  logoutUser: () => void;
  signUpUser: (user: User) => boolean;
  updateUserPassword: (email: string, newPassword: string) => boolean;
  isAuthModalOpen: boolean;
  openAuthModal: (view?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  authModalView: 'login' | 'signup';
  isAdminLoggedIn: boolean;
  loginAdmin: () => void;
  logoutAdmin: () => void;
  bookingDetails: { venue: Venue | null; date: string | null };
  setBookingDetails: (details: { venue: Venue | null; date: string | null }) => void;
  venues: Venue[];
  bookings: Booking[];
  users: User[];
  addVenue: (venue: Venue) => void;
  updateVenue: (venue: Venue) => void;
  deleteVenue: (venueId: string) => void;
  addBooking: (booking: Omit<Booking, 'id' | 'userId' | 'status'>) => void;
  addReview: (venueId: string, review: Omit<Review, 'author' | 'date' | 'language'>) => void;
  cancelBooking: (bookingId: string) => void;
  approveBooking: (bookingId: string) => void;
  notificationPermission: 'default' | 'granted' | 'denied' | 'unsupported';
  checkNotificationPermission: () => void;
  requestNotificationPermission: () => Promise<void>;
  adminNotifications: AdminNotification[];
  markAdminNotificationAsRead: (notificationId: string) => void;
  markAllAdminNotificationsAsRead: () => void;
  userNotifications: UserNotification[];
  markUserNotificationAsRead: (notificationId: string) => void;
  markAllUserNotificationsAsRead: (userId: string) => void;
  activeAdminPage: AdminPage;
  setActiveAdminPage: (page: AdminPage) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<'login' | 'signup'>('login');
  const [bookingDetails, setBookingDetails] = useState<{ venue: Venue | null; date: string | null }>({ venue: null, date: null });
  const [venues, setVenues] = useState<Venue[]>(MOCK_VENUES);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [notificationPermission, setNotificationPermission] = useState<AppContextType['notificationPermission']>('default');
  const [adminNotifications, setAdminNotifications] = useState<AdminNotification[]>([]);
  const [userNotifications, setUserNotifications] = useState<UserNotification[]>([]);
  const [activeAdminPage, setActiveAdminPage] = useState<AdminPage>('dashboard');

  const isUserLoggedIn = !!currentUser;

  const checkNotificationPermission = useCallback(() => {
    if (!('Notification' in window)) {
        setNotificationPermission('unsupported');
        return;
    }
    setNotificationPermission(Notification.permission);
  }, []);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
        setNotificationPermission('unsupported');
        alert('Push notifications are not supported in your browser.');
        return;
    }

    if (Notification.permission === 'granted') {
        if (navigator.serviceWorker.ready) {
            navigator.serviceWorker.ready.then(function(registration) {
                registration.showNotification('Mandap Book Notifications', {
                    body: 'Push notifications are already enabled!',
                    icon: '/icons/icon-192x192.png',
                });
            });
        } else {
            alert('Notifications are already enabled!');
        }
        return;
    }
     if (Notification.permission === 'denied') {
        alert('Notification permissions have been blocked. Please enable them in your browser settings.');
        return;
    }

    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);

    if (permission === 'granted') {
        console.log('Notification permission granted.');
        try {
            const registration = await navigator.serviceWorker.ready;
            const subscription = await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
            });
            console.log('Push subscription successful:', subscription);
            // In a real app, you would send this subscription object to your server
            registration.showNotification('Mandap Book Notifications', {
                body: 'You have successfully enabled notifications!',
                icon: '/icons/icon-192x192.png',
                badge: '/icons/icon-72x72.png',
            });
        } catch (error) {
            console.error('Failed to subscribe to push notifications:', error);
            alert('Failed to enable notifications. Please try again.');
        }
    } else {
        console.log('Notification permission denied.');
    }
  };

  const loginUser = (credentials: LoginCredentials): boolean => {
    const user = users.find(u => u.email.toLowerCase() === credentials.email.toLowerCase() && u.password === credentials.password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logoutUser = () => setCurrentUser(null);
  
  const addUserNotification = (notification: Omit<UserNotification, 'id' | 'timestamp' | 'isRead'>) => {
    const newNotification: UserNotification = {
        ...notification,
        id: `user-notif-${Date.now()}-${Math.random()}`,
        timestamp: new Date().toISOString(),
        isRead: false,
    };
    setUserNotifications(prev => [newNotification, ...prev]);
  };
  
  const signUpUser = (newUser: User): boolean => {
      const userExists = users.some(u => u.email.toLowerCase() === newUser.email.toLowerCase());
      if(userExists) {
        return false; // Email already in use
      }
      const userWithId = { ...newUser, id: `u${users.length + 1}` };
      setUsers(prev => [...prev, userWithId]);
      setCurrentUser(userWithId);
      addUserNotification({
        userId: userWithId.id,
        message: 'Welcome to Mandap Book! Start by finding your perfect venue.'
      });
      return true;
  };

  const updateUserPassword = (email: string, newPassword: string): boolean => {
    let userFound = false;
    setUsers(prevUsers => prevUsers.map(user => {
        if (user.email.toLowerCase() === email.toLowerCase()) {
            userFound = true;
            return { ...user, password: newPassword };
        }
        return user;
    }));
    return userFound;
  };
  
  const loginAdmin = () => setIsAdminLoggedIn(true);
  const logoutAdmin = () => setIsAdminLoggedIn(false);
  
  const openAuthModal = (view: 'login' | 'signup' = 'login') => {
      setAuthModalView(view);
      setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  const addVenue = (venue: Venue) => {
    setVenues(prev => [venue, ...prev]);
  };

  const updateVenue = (updatedVenue: Venue) => {
    setVenues(prev => prev.map(v => v.id === updatedVenue.id ? updatedVenue : v));
  };

  const deleteVenue = (venueId: string) => {
    setVenues(prev => prev.filter(v => v.id !== venueId));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'userId' | 'status'>) => {
    if (!currentUser) return;
    const newBooking: Booking = {
        ...booking,
        id: `b${bookings.length + 1 + Math.random()}`,
        userId: currentUser.id,
        status: 'pending',
    };
    setBookings(prev => [newBooking, ...prev]);

    // Add admin notification
    const newNotification: AdminNotification = {
      id: `notif-${Date.now()}`,
      bookingId: newBooking.id,
      message: `New booking for ${booking.venue.name} by ${booking.customerName}.`,
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setAdminNotifications(prev => [newNotification, ...prev]);
  };

  const cancelBooking = (bookingId: string) => {
    let cancelledBooking: Booking | null = null;
    setBookings(prevBookings =>
      prevBookings.map(booking => {
        if (booking.id === bookingId) {
          const updatedBooking = { ...booking, status: 'cancelled' as const };
          cancelledBooking = updatedBooking;
          return updatedBooking;
        }
        return booking;
      })
    );

    if (cancelledBooking) {
        addUserNotification({
            userId: cancelledBooking.userId,
            message: `Your booking for ${cancelledBooking.venue.name} has been cancelled.`,
            bookingId: cancelledBooking.id,
        });
    }
  };

  const approveBooking = (bookingId: string) => {
    let approvedBooking: Booking | null = null;
    setBookings(prevBookings =>
      prevBookings.map(booking => {
        if (booking.id === bookingId && booking.status === 'pending') {
          const updatedBooking = { ...booking, status: 'confirmed' as const };
          approvedBooking = updatedBooking;
          return updatedBooking;
        }
        return booking;
      })
    );

    if (approvedBooking) {
        addUserNotification({
            userId: approvedBooking.userId,
            message: `Your booking for ${approvedBooking.venue.name} on ${new Date(approvedBooking.bookingDate).toLocaleDateString()} has been confirmed!`,
            bookingId: approvedBooking.id,
        });
    }
  };

  const addReview = (venueId: string, review: Omit<Review, 'author' | 'date' | 'language'>) => {
    if (!currentUser) return;

    setVenues(prevVenues => 
        prevVenues.map(v => {
            if (v.id === venueId) {
                const newReview: Review = {
                    ...review,
                    author: currentUser.name,
                    date: new Date().toISOString().split('T')[0],
                    language: 'en',
                };

                const updatedReviews = [newReview, ...v.reviews];
                const newReviewCount = v.reviewCount + 1;
                const oldTotalRating = v.rating * v.reviewCount;
                const newAverageRating = parseFloat(((oldTotalRating + newReview.rating) / newReviewCount).toFixed(1));

                return {
                    ...v,
                    reviews: updatedReviews,
                    rating: newAverageRating,
                    reviewCount: newReviewCount,
                };
            }
            return v;
        })
    );
};

  const markAdminNotificationAsRead = (notificationId: string) => {
    setAdminNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllAdminNotificationsAsRead = () => {
    setAdminNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const markUserNotificationAsRead = (notificationId: string) => {
    setUserNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, isRead: true } : n))
    );
  };

  const markAllUserNotificationsAsRead = (userId: string) => {
    setUserNotifications(prev => prev.map(n => (n.userId === userId ? { ...n, isRead: true } : n)));
  };


  return (
    <AppContext.Provider value={{ 
        language, setLanguage, 
        isUserLoggedIn, currentUser, loginUser, logoutUser, signUpUser,
        updateUserPassword,
        isAuthModalOpen, openAuthModal, closeAuthModal, authModalView,
        isAdminLoggedIn, loginAdmin, logoutAdmin,
        bookingDetails, setBookingDetails,
        venues, bookings, users,
        addVenue, updateVenue, deleteVenue,
        addBooking, addReview, cancelBooking, approveBooking,
        notificationPermission, checkNotificationPermission, requestNotificationPermission,
        adminNotifications, markAdminNotificationAsRead, markAllAdminNotificationsAsRead,
        userNotifications, markUserNotificationAsRead, markAllUserNotificationsAsRead,
        activeAdminPage, setActiveAdminPage,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};