
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Icon } from '../components/common/Icon';
import { useAppContext } from '../hooks/useAppContext';
import MapView from '../components/common/MapView';
import ReviewForm from '../components/mandap/ReviewForm';

const VenueDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { setBookingDetails, venues, isUserLoggedIn, openAuthModal } = useAppContext();
    const venue = venues.find(m => m.id === id);
    
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [reviewSubmitted, setReviewSubmitted] = useState(false);

    if (!venue) {
        return <div className="text-center py-10">Venue not found.</div>;
    }
    
    const nextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % venue.images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex - 1 + venue.images.length) % venue.images.length);
    };

    const handleBookNow = () => {
        if (selectedDate) {
            setBookingDetails({ venue, date: selectedDate });
            navigate('/booking');
        } else {
            alert('Please select an available date to proceed.');
        }
    };
    
    const mainImage = venue.images[currentImageIndex];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                {/* Image Gallery */}
                <div>
                    <div className="relative">
                        <img src={mainImage} alt={venue.name} className="w-full h-64 md:h-96 object-cover" />
                        <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-md hover:bg-white transition-colors">
                            <Icon name="chevron-left" className="w-6 h-6 text-gray-800" />
                        </button>
                        <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow-md hover:bg-white transition-colors">
                            <Icon name="chevron-right" className="w-6 h-6 text-gray-800" />
                        </button>
                    </div>
                    <div className="flex space-x-2 p-2 bg-gray-100 overflow-x-auto">
                        {venue.images.map((img, index) => (
                            <img 
                                key={index} 
                                src={img} 
                                alt={`Thumbnail ${index + 1}`} 
                                onClick={() => setCurrentImageIndex(index)}
                                className={`w-24 h-16 object-cover rounded-md cursor-pointer border-2 ${index === currentImageIndex ? 'border-orange-500' : 'border-transparent'}`}
                            />
                        ))}
                    </div>
                </div>
                
                <div className="p-6 md:p-8">
                    <div className="md:flex md:justify-between md:items-start">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">{venue.name}</h1>
                            <div className="mt-2 flex items-center text-gray-600">
                                <Icon name="location" className="w-5 h-5 mr-2" />
                                <span>{venue.location}, {venue.city}</span>
                            </div>
                            <div className="mt-2 flex items-center space-x-4">
                                <div className="flex items-center bg-gray-100 px-2 py-1 rounded-full">
                                    <Icon name="star" className="w-4 h-4 text-yellow-500 mr-1" />
                                    <span className="font-semibold">{venue.rating.toFixed(1)} ({venue.reviewCount} reviews)</span>
                                </div>
                                <div className="flex items-center">
                                    <Icon name="users" className="w-5 h-5 mr-2 text-gray-600" />
                                    <span className="font-semibold">{venue.capacity} Guests</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 md:mt-0 text-right">
                             <p className="text-3xl font-bold text-orange-600">₹{venue.pricePerDay.toLocaleString('en-IN')}<span className="text-lg font-normal text-gray-600">/day</span></p>
                        </div>
                    </div>

                    <div className="mt-8 border-t pt-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">About this venue</h2>
                        <p className="text-gray-600 leading-relaxed">{venue.description}</p>
                    </div>

                    <div className="mt-8 border-t pt-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Amenities</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {venue.amenities.map(amenity => (
                                <div key={amenity} className="flex items-center text-gray-700">
                                    <div className="bg-orange-100 p-2 rounded-full mr-3">
                                        <Icon name="star" className="w-4 h-4 text-orange-600" />
                                    </div>
                                    <span>{amenity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {venue.bookingType === 'contact' ? (
                        <div className="mt-8 border-t pt-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact to Book</h2>
                            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                                <p className="text-gray-700 leading-relaxed font-medium">
                                    To ensure personalized service, this venue is booked exclusively through direct contact. Please get in touch for availability and booking inquiries.
                                </p>
                                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                                    <a
                                        href={`tel:${venue.phone}`}
                                        className="flex-1 flex items-center justify-center bg-blue-500 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-600 transition-colors text-lg"
                                    >
                                        <Icon name="phone" className="w-6 h-6 mr-3"/>
                                        Call Now
                                    </a>
                                    <a
                                        href={`https://wa.me/91${venue.phone}?text=${encodeURIComponent(`Hello, I'm interested in booking ${venue.name}.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center bg-green-500 text-white font-bold py-3 px-6 rounded-md hover:bg-green-600 transition-colors text-lg"
                                    >
                                        <Icon name="whatsapp" className="w-6 h-6 mr-3"/>
                                        WhatsApp Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-8 border-t pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Available Dates</h2>
                                <div className="flex flex-wrap gap-3">
                                    {venue.availableDates.map(date => (
                                        <button
                                            key={date}
                                            onClick={() => setSelectedDate(date)}
                                            className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${selectedDate === date ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                                        >
                                            {new Date(date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-orange-50 p-6 rounded-lg text-center">
                                 <h3 className="text-xl font-bold">Book Your Date</h3>
                                 <p className="text-gray-600 mt-2">Select an available date to proceed with your booking.</p>
                                 <button
                                    onClick={handleBookNow}
                                    disabled={!selectedDate}
                                    className="mt-4 w-full bg-orange-600 text-white font-bold py-3 rounded-md hover:bg-orange-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    {selectedDate ? `Book for ${new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : 'Select a Date'}
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 border-t pt-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Reviews ({venue.reviewCount})</h2>
                        <div className="space-y-6">
                            {venue.reviews.length > 0 ? venue.reviews.map((review, index) => (
                                <div key={index} className="border-b pb-4 last:pb-0 last:border-b-0">
                                    <div className="flex items-center mb-1">
                                        <div className="flex items-center">
                                            {[...Array(5)].map((_, i) => (
                                                <Icon key={i} name="star" className={`w-5 h-5 ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`} />
                                            ))}
                                        </div>
                                        <span className="ml-2 text-sm font-semibold">{review.author}</span>
                                        <span className="ml-auto text-xs text-gray-500">{review.date}</span>
                                    </div>
                                    <p className="text-gray-600">{review.comment}</p>
                                </div>
                            )) : (
                                <p className="text-gray-500 italic">No reviews yet. Be the first to share your experience!</p>
                            )}
                        </div>
                         <div className="mt-8">
                            {reviewSubmitted ? (
                                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md" role="alert">
                                    <p className="font-bold">Thank you!</p>
                                    <p>Your review has been submitted successfully.</p>
                                </div>
                            ) : isUserLoggedIn ? (
                                <ReviewForm venueId={venue.id} onReviewSubmit={() => setReviewSubmitted(true)} />
                            ) : (
                                <div className="text-center bg-gray-100 p-6 rounded-lg">
                                    <p className="text-gray-700 font-medium">Want to share your experience?</p>
                                    <button 
                                        onClick={() => openAuthModal('login')}
                                        className="mt-2 bg-orange-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
                                    >
                                        Login to Write a Review
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mt-8 bg-white rounded-lg shadow-xl p-6 md:p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Location on Map</h3>
                <div className="h-96 rounded-lg overflow-hidden border">
                    <MapView venues={[venue]} />
                </div>
            </div>
        </div>
    );
};

export default VenueDetailPage;