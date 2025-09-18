import React, { useState, useMemo } from 'react';
import { Booking } from '../types';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../hooks/useAppContext';

const statusStyles: { [key in Booking['status']]: string } = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    past: 'bg-gray-100 text-gray-800',
    cancelled: 'bg-red-100 text-red-800'
};

const BookingCard: React.FC<{ booking: Booking; onCancel: (booking: Booking) => void; }> = ({ booking, onCancel }) => {
    const navigate = useNavigate();
    return (
        <div className="bg-white p-4 rounded-lg shadow-md flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <img src={booking.venue.images[0]} alt={booking.venue.name} className="w-full sm:w-32 h-32 object-cover rounded-md" />
            <div className="flex-grow">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusStyles[booking.status]}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
                <h3 className="text-lg font-bold mt-1">{booking.venue.name}</h3>
                <p className="text-sm font-semibold text-orange-700">{booking.functionType}</p>
                <p className="text-sm text-gray-600">Booking Date: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                <p className="text-sm text-gray-600">Total Paid: ₹{booking.totalPaid.toLocaleString('en-IN')}</p>
            </div>
            <div className="self-stretch sm:self-center flex flex-row sm:flex-col space-x-2 sm:space-x-0 sm:space-y-2">
                <button onClick={() => navigate(`/venue/${booking.venue.id}`)} className="bg-orange-600 text-white text-sm px-4 py-2 rounded-md hover:bg-orange-700 transition-colors">View Details</button>
                {(booking.status === 'pending' || booking.status === 'confirmed') && (
                    <button onClick={() => onCancel(booking)} className="bg-red-100 text-red-700 text-sm px-4 py-2 rounded-md hover:bg-red-200 transition-colors">Cancel</button>
                )}
            </div>
        </div>
    )
}

const CancellationPolicyModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    booking: Booking | null;
}> = ({ isOpen, onClose, onConfirm, booking }) => {
    if (!isOpen || !booking) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date
    const bookingDate = new Date(booking.bookingDate + 'T00:00:00');
    const diffTime = bookingDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const feeApplies = diffDays <= 7;
    const cancellationFee = booking.venue.pricePerDay * 0.20;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" role="dialog" aria-modal="true" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-gray-800 text-center">Cancellation Policy</h3>
                <div className="my-6 text-gray-600 space-y-4">
                    <p>Please review our cancellation policy before proceeding:</p>
                    <ul className="list-disc list-inside space-y-2 pl-2">
                        <li>Cancellations are <span className="font-semibold">free</span> if made more than 7 days before the booking date.</li>
                        <li>A <span className="font-semibold">20% cancellation fee</span> applies if the booking is cancelled 7 days or less before the booking date.</li>
                    </ul>
                    <div className={`p-4 rounded-md ${feeApplies ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'} border`}>
                        {feeApplies ? (
                             <p className="font-semibold text-red-800">
                                Your booking is within the 7-day window. A fee of ₹{cancellationFee.toLocaleString('en-IN')} will be deducted from your refund.
                            </p>
                        ) : (
                             <p className="font-semibold text-green-800">
                                Your booking is eligible for a full, free cancellation.
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex justify-center space-x-4 mt-8">
                    <button onClick={onClose} className="bg-gray-200 text-gray-800 font-semibold px-6 py-2 rounded-md hover:bg-gray-300 transition-colors">
                        Go Back
                    </button>
                    <button onClick={onConfirm} className="bg-orange-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-orange-700 transition-colors">
                        Proceed to Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};


const CancelConfirmationModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    booking: Booking | null;
}> = ({ isOpen, onClose, onConfirm, booking }) => {
    if (!isOpen || !booking) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" role="dialog" aria-modal="true" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-gray-800">Confirm Cancellation</h3>
                <p className="my-4 text-gray-600">
                    Are you sure you want to cancel your booking for <span className="font-semibold">{booking.venue.name}</span> on <span className="font-semibold">{new Date(booking.bookingDate).toLocaleDateString()}</span>?
                </p>
                <div className="flex justify-center space-x-4 mt-6">
                    <button onClick={onClose} className="bg-gray-200 text-gray-800 font-semibold px-6 py-2 rounded-md hover:bg-gray-300 transition-colors">
                        Go Back
                    </button>
                    <button onClick={onConfirm} className="bg-red-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-red-700 transition-colors">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
};

const UserProfilePage: React.FC = () => {
    const { bookings, currentUser, cancelBooking } = useAppContext();
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
    const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);

    const userBookings = useMemo(() => {
        if (!currentUser) return [];
        return bookings.filter(b => b.userId === currentUser.id);
    }, [bookings, currentUser]);

    const upcomingBookings = useMemo(() => userBookings.filter(b => b.status === 'pending' || b.status === 'confirmed'), [userBookings]);
    const pastBookings = useMemo(() => userBookings.filter(b => b.status === 'past'), [userBookings]);
    const cancelledBookings = useMemo(() => userBookings.filter(b => b.status === 'cancelled'), [userBookings]);
    
    const handleOpenCancelFlow = (booking: Booking) => {
        setBookingToCancel(booking);
        setIsPolicyModalOpen(true);
    };

    const handleCloseModals = () => {
        setBookingToCancel(null);
        setIsPolicyModalOpen(false);
        setIsCancelModalOpen(false);
    };
    
    const handleProceedToConfirmation = () => {
        setIsPolicyModalOpen(false);
        setIsCancelModalOpen(true);
    };

    const handleConfirmCancel = () => {
        if (bookingToCancel) {
            cancelBooking(bookingToCancel.id);
        }
        handleCloseModals();
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
            {currentUser && <p className="text-gray-600 mb-6">Welcome back, {currentUser.name}!</p>}
            
            <div className="mb-6 border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button 
                        onClick={() => setActiveTab('upcoming')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'upcoming' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                    >
                        Upcoming ({upcomingBookings.length})
                    </button>
                     <button 
                        onClick={() => setActiveTab('past')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'past' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                    >
                        Past ({pastBookings.length})
                    </button>
                    <button 
                        onClick={() => setActiveTab('cancelled')}
                        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'cancelled' ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                    >
                        Cancelled ({cancelledBookings.length})
                    </button>
                </nav>
            </div>

            <div className="space-y-6">
                {activeTab === 'upcoming' && (
                    upcomingBookings.length > 0 
                    ? upcomingBookings.map(b => <BookingCard key={b.id} booking={b} onCancel={handleOpenCancelFlow} />)
                    : <p>You have no upcoming bookings.</p>
                )}
                {activeTab === 'past' && (
                    pastBookings.length > 0
                    ? pastBookings.map(b => <BookingCard key={b.id} booking={b} onCancel={() => {}} />)
                    : <p>You have no past bookings.</p>
                )}
                {activeTab === 'cancelled' && (
                    cancelledBookings.length > 0
                    ? cancelledBookings.map(b => <BookingCard key={b.id} booking={b} onCancel={() => {}} />)
                    : <p>You have no cancelled bookings.</p>
                )}
            </div>
            
            <CancellationPolicyModal
                isOpen={isPolicyModalOpen}
                onClose={handleCloseModals}
                onConfirm={handleProceedToConfirmation}
                booking={bookingToCancel}
            />
            <CancelConfirmationModal
                isOpen={isCancelModalOpen}
                onClose={handleCloseModals}
                onConfirm={handleConfirmCancel}
                booking={bookingToCancel}
            />
        </div>
    );
};

export default UserProfilePage;