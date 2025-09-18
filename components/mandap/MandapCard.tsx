
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Venue } from '../../types';
import { Icon } from '../common/Icon';

interface VenueCardProps {
  venue: Venue;
}

const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(`/venue/${venue.id}`);
  };

  const whatsappMessage = `Hello, I'm interested in booking ${venue.name}.`;

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col h-full ${venue.isPremium ? 'border-2 border-yellow-400' : ''}`}>
      <div className="relative">
        <img className="w-full h-48 object-cover" src={venue.images[0]} alt={venue.name} />
        {venue.isPremium && (
            <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-md text-xs font-bold tracking-wide flex items-center z-10">
                <Icon name="crown" className="w-4 h-4 mr-1 fill-current"/>
                PREMIUM
            </div>
        )}
        <div className="absolute top-2 right-2 bg-white/90 text-orange-600 px-2 py-1 rounded-full text-sm font-bold">
            ₹{venue.pricePerDay.toLocaleString('en-IN')}/day
        </div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-800 pr-2">{venue.name}</h3>
            <div className="flex-shrink-0 bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                <Icon name="star" className="w-4 h-4 text-yellow-500 mr-1"/>
                {venue.rating.toFixed(1)} ({venue.reviewCount})
            </div>
        </div>
        
        {venue.isPremium && venue.premiumTagline && (
          <p className="mt-2 text-sm text-yellow-700 italic">"{venue.premiumTagline}"</p>
        )}

        <div className="mt-2 flex items-center text-gray-600 text-sm">
          <Icon name="location" className="w-4 h-4 mr-2"/>
          <span>{venue.location}</span>
        </div>
        <div className="mt-1 flex items-center text-gray-600 text-sm">
          <Icon name="users" className="w-4 h-4 mr-2"/>
          <span>Capacity: {venue.capacity} guests</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
            {venue.amenities.slice(0, 3).map(amenity => (
                 <span key={amenity} className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">{amenity}</span>
            ))}
            {venue.amenities.length > 3 && (
                 <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">+{venue.amenities.length - 3} more</span>
            )}
        </div>
        <div className="mt-auto pt-4 flex items-center space-x-2">
            <button 
                onClick={handleBookNow}
                className="flex-1 bg-orange-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-orange-700 transition-colors"
            >
                {venue.bookingType === 'contact' ? 'Contact to Book' : 'View Details'}
            </button>
            <a
                href={`tel:${venue.phone}`}
                aria-label={`Call ${venue.name}`}
                className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
            >
                <Icon name="phone" className="w-5 h-5"/>
            </a>
            <a
                href={`https://wa.me/91${venue.phone}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${venue.name}`}
                className="p-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
            >
                <Icon name="whatsapp" className="w-5 h-5"/>
            </a>
        </div>
      </div>
    </div>
  );
};

export default VenueCard;