
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';
import { Icon } from '../components/common/Icon';
import { Booking, FunctionTypes } from '../types';

const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookingDetails, addBooking, currentUser } = useAppContext();
  const { venue, date } = bookingDetails;
  
  const [step, setStep] = useState(1);
  const [customerDetails, setCustomerDetails] = useState({
      fullName: '',
      phone: '',
      email: ''
  });
  const [functionType, setFunctionType] = useState('');

  useEffect(() => {
    if (currentUser) {
      setCustomerDetails({
        fullName: currentUser.name,
        phone: currentUser.phone,
        email: currentUser.email,
      });
    }
  }, [currentUser]);

  if (!venue || !date) {
    return (
        <div className="text-center py-10">
            <p>Booking details not found. Please select a Venue and date first.</p>
            <button onClick={() => navigate('/search')} className="mt-4 bg-orange-600 text-white px-4 py-2 rounded-md">
                Find a Venue
            </button>
        </div>
    );
  }

  const advancePayment = venue.pricePerDay * 0.75;

  const handleDetailsSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(customerDetails.fullName && customerDetails.phone && customerDetails.email) {
          setStep(2); 
      } else {
          alert("Please fill all customer details.");
      }
  };
  
  const handlePayment = () => {
    const newBooking: Omit<Booking, 'id' | 'userId' | 'status'> = {
        venue,
        customerName: customerDetails.fullName,
        customerEmail: customerDetails.email,
        customerPhone: customerDetails.phone,
        bookingDate: date,
        functionType,
        totalPaid: advancePayment,
    };
    addBooking(newBooking);
    navigate('/confirmation');
  };

  const renderBookingDetails = () => (
      <div className="max-w-3xl mx-auto mt-10">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-orange-600 p-4">
                <h2 className="text-2xl font-bold text-white">Booking Details</h2>
            </div>
            <div className="p-6">
                <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold mb-2">Booking Summary</h3>
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Venue:</span>
                        <span className="font-medium text-gray-800">{venue.name}</span>
                    </div>
                    <div className="flex justify-between py-1">
                        <span className="text-gray-600">Selected Date:</span>
                        <span className="font-medium text-gray-800">{new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                     <div className="flex justify-between py-1">
                        <span className="text-gray-600">Function Type:</span>
                        <span className={`font-medium ${functionType ? 'text-gray-800' : 'text-gray-500 italic'}`}>{functionType || 'Not yet selected'}</span>
                    </div>
                     <div className="flex justify-between py-1">
                        <span className="text-gray-600">Total Amount:</span>
                        <span className="font-medium text-gray-800">₹{venue.pricePerDay.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 mt-2 text-orange-600">
                        <span className="font-bold">Advance Payment (75%):</span>
                        <span className="font-bold text-xl">₹{advancePayment.toLocaleString('en-IN')}</span>
                    </div>
                </div>

                <form onSubmit={handleDetailsSubmit} className="mt-6">
                    <h3 className="text-lg font-semibold mb-4">Customer &amp; Event Details</h3>
                    <div className="mb-4">
                        <label htmlFor="functionType" className="block text-sm font-medium text-gray-700">Type of Function</label>
                        <select
                            id="functionType"
                            value={functionType}
                            onChange={e => setFunctionType(e.target.value)}
                            className="mt-1 w-full border border-gray-300 rounded-md p-2 bg-white focus:ring-orange-500 focus:border-orange-500"
                            required
                        >
                            <option value="" disabled>-- Select a function type --</option>
                            {FunctionTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input type="text" id="fullName" value={customerDetails.fullName} onChange={e => setCustomerDetails({...customerDetails, fullName: e.target.value})} className="mt-1 w-full border border-gray-300 rounded-md p-2" required />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input type="tel" id="phone" value={customerDetails.phone} onChange={e => setCustomerDetails({...customerDetails, phone: e.target.value})} className="mt-1 w-full border border-gray-300 rounded-md p-2" required />
                        </div>
                    </div>
                    <div className="mt-4">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" value={customerDetails.email} onChange={e => setCustomerDetails({...customerDetails, email: e.target.value})} className="mt-1 w-full border border-gray-300 rounded-md p-2" required />
                    </div>
                    <button type="submit" className="mt-6 w-full bg-orange-600 text-white font-bold py-3 rounded-md hover:bg-orange-700 transition-colors">
                        Proceed to Payment
                    </button>
                </form>
            </div>
        </div>
    </div>
  );

  const renderPayment = () => (
    <div className="max-w-md mx-auto mt-10 text-center">
        <div className="bg-white p-8 rounded-lg shadow-lg">
            <button onClick={() => setStep(1)} className="flex items-center text-gray-600 hover:text-orange-600 mb-4">
                <Icon name="arrow-left" className="w-5 h-5 mr-2" /> Back to Details
            </button>
            <div className="flex justify-center items-center space-x-2">
                <img src="https://via.placeholder.com/32" alt="PhonePe Logo" className="w-8 h-8"/>
                <h2 className="text-2xl font-bold">PhonePe</h2>
            </div>
            <p className="mt-2 text-purple-700 font-semibold">ACCEPTED HERE</p>
            <p className="mt-4 text-gray-600">Scan & Pay Using PhonePe App</p>
            <div className="my-6 p-4 border rounded-lg inline-block">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=8767244752@ybl%26pn=Sopan%26am=${advancePayment}%26cu=INR`} alt="QR Code" className="w-48 h-48 mx-auto" />
            </div>
            <p className="text-xl font-bold">SOPAN</p>
            
            <button onClick={handlePayment} className="mt-8 w-full bg-green-500 text-white font-bold py-3 rounded-md hover:bg-green-600 transition-colors">
                I have paid, Confirm Booking
            </button>
             <p className="mt-4 text-xs text-gray-500">© 2025, All rights reserved, PhonePe Internet Pvt Ltd.</p>
        </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {step === 1 ? renderBookingDetails() : renderPayment()}
    </div>
  );
};

export default BookingPage;