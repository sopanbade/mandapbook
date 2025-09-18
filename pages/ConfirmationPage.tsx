
import React from 'react';
import { Link } from 'react-router-dom';

const ConfirmationPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h1 className="mt-6 text-3xl font-bold text-gray-800">Booking Confirmed!</h1>
        <p className="mt-4 text-gray-600">
          Thank you for your booking. You will receive a confirmation message on SMS and WhatsApp shortly.
        </p>
        <div className="mt-8 space-x-4">
          <Link to="/profile" className="bg-orange-600 text-white font-semibold py-2 px-6 rounded-md hover:bg-orange-700 transition-colors">
            View My Bookings
          </Link>
          <Link to="/" className="text-orange-600 font-semibold py-2 px-6 rounded-md hover:text-orange-800 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
