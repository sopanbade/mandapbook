
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import VenueCard from '../components/mandap/MandapCard';
import { useAppContext } from '../hooks/useAppContext';
import MapView from '../components/common/MapView';

const SearchPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const { venues } = useAppContext();
    const initialCity = searchParams.get('city') || '';

    const [searchTerm, setSearchTerm] = useState(initialCity);
    const [capacity, setCapacity] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [premiumOnly, setPremiumOnly] = useState(false);

    const filteredVenues = useMemo(() => {
        return venues.filter(venue => {
            const matchesSearch = searchTerm ? venue.city.toLowerCase().includes(searchTerm.toLowerCase()) : true;
            
            const matchesCapacity = (() => {
                if (!capacity) return true;
                const [min, max] = capacity.split('-').map(Number);
                if (max) return venue.capacity >= min && venue.capacity <= max;
                return venue.capacity >= min;
            })();

            const matchesPrice = (() => {
                if (!priceRange) return true;
                const maxPrice = Number(priceRange);
                return venue.pricePerDay <= maxPrice;
            })();
            
            const matchesPremium = premiumOnly ? venue.isPremium : true;

            return matchesSearch && matchesCapacity && matchesPrice && matchesPremium;
        });
    }, [searchTerm, capacity, priceRange, premiumOnly, venues]);
    
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="lg:flex lg:space-x-8">
                {/* Filters Sidebar */}
                <aside className="lg:w-1/4 mb-8 lg:mb-0">
                    <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Filters</h3>
                        
                        <div className="mb-4">
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700">Location (City)</label>
                            <input 
                                type="text"
                                id="search"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                                placeholder="e.g. Pune"
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">Capacity</label>
                            <select 
                                id="capacity"
                                value={capacity}
                                onChange={e => setCapacity(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            >
                                <option value="">Any</option>
                                <option value="100-500">100-500 Guests</option>
                                <option value="500-1000">500-1000 Guests</option>
                                <option value="1000-">1000+ Guests</option>
                            </select>
                        </div>
                        
                        <div className="mb-4">
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700">Max Price Per Day</label>
                            <select 
                                id="price"
                                value={priceRange}
                                onChange={e => setPriceRange(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                            >
                                <option value="">Any</option>
                                <option value="20000">Up to ₹20,000</option>
                                <option value="50000">Up to ₹50,000</option>
                                <option value="100000">Up to ₹1,00,000</option>
                            </select>
                        </div>

                        <div className="pt-4 mt-2 border-t border-gray-200">
                            <label className="flex items-center cursor-pointer">
                                <input 
                                    type="checkbox"
                                    checked={premiumOnly}
                                    onChange={e => setPremiumOnly(e.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                                />
                                <span className="ml-3 text-sm font-medium text-gray-700">Premium Venues Only</span>
                            </label>
                        </div>
                    </div>
                </aside>
                
                {/* Results Grid */}
                <main className="lg:w-3/4">
                    <h2 className="text-2xl font-bold mb-6">
                        {filteredVenues.length} {filteredVenues.length === 1 ? 'Venue' : 'Venues'} Found
                    </h2>

                    {filteredVenues.length > 0 && (
                        <div className="h-96 mb-8 rounded-lg overflow-hidden border">
                            <MapView venues={filteredVenues} />
                        </div>
                    )}
                    
                    {filteredVenues.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredVenues.map(venue => (
                                <VenueCard key={venue.id} venue={venue} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold">No Venues Found</h3>
                            <p className="text-gray-600 mt-2">Try adjusting your filters to find the perfect venue.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default SearchPage;