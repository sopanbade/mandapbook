
import React from 'react';
import { Venue } from '../../types';
import { Icon } from './Icon';

interface MapViewProps {
  venues: Venue[];
}

const MapView: React.FC<MapViewProps> = ({ venues }) => {
  if (!venues || venues.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full h-full bg-gray-200 rounded-lg shadow-inner overflow-hidden">
      <img 
        src="https://i.imgur.com/sN4aH2e.png" // A generic, blurred map background
        alt="Map of venue locations"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/20 flex flex-wrap items-start content-start p-4 gap-4 overflow-auto">
        {venues.map((venue) => (
          <div 
            key={venue.id}
            className="bg-white/90 backdrop-blur-sm rounded-full shadow-lg p-2 pr-3 flex items-center"
          >
            <div className="bg-orange-600 rounded-full p-1 mr-2">
              <Icon name="map-pin" className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-800">{venue.name}</span>
          </div>
        ))}
      </div>
       <div className="absolute bottom-2 right-2 bg-white/70 backdrop-blur-sm text-xs text-gray-700 px-2 py-1 rounded">
         Map view is for demonstration purposes only.
      </div>
    </div>
  );
};

export default MapView;