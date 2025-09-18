
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VenueCard from '../components/mandap/MandapCard';
import { useAppContext } from '../hooks/useAppContext';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { venues } = useAppContext();
  const [city, setCity] = useState('');

  const premiumVenues = venues.filter(m => m.isPremium);
  const regularVenues = venues.filter(m => !m.isPremium).slice(0, 3);


  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?city=${city}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/10/1600/900')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Find Your Perfect Venue</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">Book Mandaps, Pavilions & Halls for weddings, parties, and corporate events.</p>
          <form onSubmit={handleSearch} className="mt-8 w-full max-w-2xl bg-white/20 backdrop-blur-sm p-4 rounded-lg shadow-lg flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Search by city (e.g., Pune, Mumbai)"
              className="w-full sm:flex-grow px-4 py-3 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button type="submit" className="bg-orange-600 text-white font-bold py-3 px-8 rounded-md hover:bg-orange-700 transition-colors">
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Premium Venues Section */}
      {premiumVenues.length > 0 && (
        <div className="py-16 bg-gray-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-yellow-400 mb-2">Premium Venues</h2>
            <p className="text-center text-gray-300 mb-12">Experience luxury and elegance at our finest selection of venues.</p>
            <div className="relative">
                <div className="flex space-x-8 overflow-x-auto pb-4 -mx-4 px-4">
                    {premiumVenues.map(venue => (
                        <div key={venue.id} className="flex-shrink-0 w-full sm:w-[45%] md:w-[31%] lg:w-[32%]">
                            <VenueCard venue={venue} />
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Rated Venues Section */}
      <div className="py-16 bg-orange-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Top Rated Venues</h2>
          <p className="text-center text-gray-600 mb-12">Handpicked venues loved by our customers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularVenues.map(venue => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;