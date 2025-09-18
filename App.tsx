
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './hooks/useAppContext';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import VenueDetailPage from './pages/MandapDetailPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import UserProfilePage from './pages/UserProfilePage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import AuthModal from './components/auth/AuthModal';
import ContactPage from './pages/ContactPage';

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAdminLoggedIn } = useAppContext();
  return isAdminLoggedIn ? children : <Navigate to="/admin/login" />;
};

const UserRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { isUserLoggedIn, openAuthModal } = useAppContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isUserLoggedIn) {
            openAuthModal();
            navigate('/');
        }
    }, [isUserLoggedIn, openAuthModal, navigate]);

    return isUserLoggedIn ? children : null;
};

const AppRoutes: React.FC = () => {
  const { checkNotificationPermission } = useAppContext();
  
  useEffect(() => {
    checkNotificationPermission();
  }, [checkNotificationPermission]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <AuthModal />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/venue/:id" element={<VenueDetailPage />} />
          <Route 
            path="/booking" 
            element={
              <UserRoute>
                <BookingPage />
              </UserRoute>
            } 
          />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route 
            path="/profile" 
            element={
              <UserRoute>
                <UserProfilePage />
              </UserRoute>
            } 
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route 
            path="/admin/*" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
};

export default App;
