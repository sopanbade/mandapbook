import React, { useState, useEffect } from 'react';
import { Venue } from '../../types';

interface VenueFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (venue: Venue) => void;
  venue: Venue | null;
}

// FIX: Define a specific type for the form data to ensure type safety for properties like 'bookingType'.
type VenueFormData = {
  name: string;
  location: string;
  city: string;
  capacity: number;
  pricePerDay: number;
  phone: string;
  amenities: string;
  description: string;
  images: string[];
  availableDates: string[];
  isPremium: boolean;
  premiumTagline: string;
  bookingType: 'online' | 'contact';
};

const VenueFormModal: React.FC<VenueFormModalProps> = ({ isOpen, onClose, onSubmit, venue }) => {
  
  const getInitialState = (): VenueFormData => {
    if (venue) {
      return {
        name: venue.name,
        location: venue.location,
        city: venue.city,
        capacity: venue.capacity,
        pricePerDay: venue.pricePerDay,
        phone: venue.phone || '',
        amenities: venue.amenities.join(', '),
        description: venue.description,
        images: venue.images || [],
        availableDates: venue.availableDates || [],
        isPremium: venue.isPremium || false,
        premiumTagline: venue.premiumTagline || '',
        bookingType: venue.bookingType || 'online',
      };
    }
    return {
      name: '',
      location: '',
      city: '',
      capacity: 0,
      pricePerDay: 0,
      phone: '',
      amenities: '',
      description: '',
      images: [],
      availableDates: [],
      isPremium: false,
      premiumTagline: '',
      bookingType: 'online',
    };
  };

  const [formData, setFormData] = useState<VenueFormData>(getInitialState());
  const [dateInput, setDateInput] = useState('');

  useEffect(() => {
    setFormData(getInitialState());
  }, [venue, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const isNumeric = ['capacity', 'pricePerDay'].includes(name);
    setFormData(prev => ({ ...prev, [name]: isNumeric ? Number(value) : value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setFormData(prev => ({
              ...prev,
              images: [...prev.images, reader.result as string]
            }));
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };
  
  const handleAddDate = () => {
    if (dateInput && !formData.availableDates.includes(dateInput)) {
      const newDates = [...formData.availableDates, dateInput].sort((a,b) => new Date(a).getTime() - new Date(b).getTime());
      setFormData(prev => ({ ...prev, availableDates: newDates }));
      setDateInput('');
    }
  };

  const handleRemoveDate = (dateToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      availableDates: prev.availableDates.filter(date => date !== dateToRemove)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submittedVenue: Venue = {
      id: venue?.id || Date.now().toString(),
      rating: venue?.rating || 0,
      reviewCount: venue?.reviewCount || 0,
      reviews: venue?.reviews || [],
      ...formData,
      amenities: formData.amenities.split(',').map(a => a.trim()).filter(a => a),
      coordinates: venue?.coordinates || { lat: 0, lng: 0 },
      premiumTagline: formData.isPremium ? formData.premiumTagline : undefined,
    };
    onSubmit(submittedVenue);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" role="dialog" aria-modal="true">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-2xl font-bold">{venue ? 'Edit Venue' : 'Add New Venue'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-3xl leading-none">&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
              <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">Capacity</label>
              <input type="number" name="capacity" id="capacity" value={formData.capacity} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
            </div>
            <div>
              <label htmlFor="pricePerDay" className="block text-sm font-medium text-gray-700">Price Per Day (₹)</label>
              <input type="number" name="pricePerDay" id="pricePerDay" value={formData.pricePerDay} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
              <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required placeholder="e.g. 9876543210"/>
            </div>
          </div>
          <div>
              <label className="block text-sm font-medium text-gray-700">Available Dates</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                  <input 
                      type="date" 
                      value={dateInput}
                      onChange={e => setDateInput(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="flex-1 block w-full rounded-none rounded-l-md border-gray-300 p-2 focus:ring-orange-500 focus:border-orange-500"
                  />
                  <button 
                      type="button" 
                      onClick={handleAddDate}
                      className="inline-flex items-center px-3 py-2 border border-l-0 border-gray-300 bg-gray-50 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-r-md"
                  >
                      Add Date
                  </button>
              </div>
              {formData.availableDates.length > 0 && (
                  <div className="mt-2 p-2 border rounded-md bg-gray-50 flex flex-wrap gap-2">
                      {formData.availableDates.map(date => (
                          <span key={date} className="flex items-center bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                              {new Date(date + 'T00:00:00').toLocaleDateString('en-CA')}
                              <button 
                                  type="button" 
                                  onClick={() => handleRemoveDate(date)}
                                  className="ml-2 text-orange-600 hover:text-orange-800 font-bold"
                                  aria-label={`Remove ${date}`}
                              >
                                  &times;
                              </button>
                          </span>
                      ))}
                  </div>
              )}
          </div>
           <div>
            <label htmlFor="amenities" className="block text-sm font-medium text-gray-700">Amenities (comma-separated)</label>
            <input type="text" name="amenities" id="amenities" placeholder="e.g. AC, Parking, Sound System" value={formData.amenities} onChange={handleChange} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" />
          </div>

          <div className="pt-4 border-t">
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <div className="mt-2 flex items-center space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="standard"
                  checked={!formData.isPremium}
                  onChange={() => setFormData(prev => ({ ...prev, isPremium: false, premiumTagline: '' }))}
                  className="h-4 w-4 border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="ml-2 text-sm text-gray-700">Standard</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="premium"
                  checked={formData.isPremium}
                  onChange={() => setFormData(prev => ({ ...prev, isPremium: true }))}
                  className="h-4 w-4 border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="ml-2 text-sm text-gray-700">Premium</span>
              </label>
            </div>
          </div>

          {formData.isPremium && (
              <div>
                  <label htmlFor="premiumTagline" className="block text-sm font-medium text-gray-700">Premium Tagline</label>
                  <input 
                      type="text" 
                      name="premiumTagline" 
                      id="premiumTagline" 
                      value={formData.premiumTagline} 
                      onChange={handleChange} 
                      className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" 
                      placeholder="e.g. Where royalty meets romance."
                  />
              </div>
          )}

          <div className="pt-4 border-t">
            <label className="block text-sm font-medium text-gray-700">Booking Method</label>
            <div className="mt-2 flex items-center space-x-6">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="bookingType"
                  value="online"
                  checked={formData.bookingType === 'online'}
                  onChange={() => setFormData(prev => ({ ...prev, bookingType: 'online' }))}
                  className="h-4 w-4 border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="ml-2 text-sm text-gray-700">Online Booking</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="bookingType"
                  value="contact"
                  checked={formData.bookingType === 'contact'}
                  onChange={() => setFormData(prev => ({ ...prev, bookingType: 'contact' }))}
                  className="h-4 w-4 border-gray-300 text-orange-600 focus:ring-orange-500"
                />
                <span className="ml-2 text-sm text-gray-700">Contact to Book</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Images</label>
            <div className="mt-2 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img src={image} alt={`Preview ${index + 1}`} className="w-full h-24 object-cover rounded-md" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove image"
                  >
                    &times;
                  </button>
                </div>
              ))}
              <label htmlFor="image-upload" className="w-full h-24 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-50 text-gray-500">
                <div className="text-center">
                  <svg className="mx-auto h-8 w-8" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="mt-1 block text-xs font-medium">Add</span>
                </div>
                <input id="image-upload" name="image-upload" type="file" multiple accept="image/*" className="sr-only" onChange={handleImageChange} />
              </label>
            </div>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={4} className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" required />
          </div>
          <div className="flex justify-end space-x-4 pt-4 border-t mt-6">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700">Save Venue</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VenueFormModal;