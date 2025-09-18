
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
    const location = useLocation();
    if(location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-orange-500">Mandap Book</h3>
            <p className="mt-2 text-gray-400 text-sm">Your perfect venue, one click away.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-200">Quick Links</h4>
            <ul className="mt-2 space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white text-sm">Home</Link></li>
              <li><Link to="/search" className="text-gray-400 hover:text-white text-sm">Search</Link></li>
              <li><Link to="/profile" className="text-gray-400 hover:text-white text-sm">My Bookings</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white text-sm">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-200">Contact</h4>
             <ul className="mt-2 space-y-2">
              <li className="text-gray-400 text-sm">contact@mandapbook.com</li>
              <li className="text-gray-400 text-sm">+91 8767244752</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-200">Follow Us</h4>
            {/* Social media icons can be added here */}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Mandap Book. All rights reserved.</p>
          <p className="mt-1"><Link to="/admin" className="hover:text-white">Admin Panel</Link></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
