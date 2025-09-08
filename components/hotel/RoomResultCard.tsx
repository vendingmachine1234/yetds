import React from 'react';
import type { RoomInfo } from '../../types';
import { UsersIcon } from '../icons';

interface RoomResultCardProps {
    room: RoomInfo;
    onSelect: (room: RoomInfo) => void;
}

const AvailabilityBadge: React.FC<{ availability: RoomInfo['availability'] }> = ({ availability }) => {
    const baseClasses = "px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider";
    if (availability === 'available') {
        return <div className={`${baseClasses} bg-green-100 text-green-800`}>Available</div>;
    }
    if (availability === 'few_left') {
        return <div className={`${baseClasses} bg-orange-100 text-orange-800`}>Only a few left</div>;
    }
    return <div className={`${baseClasses} bg-red-100 text-red-800`}>Sold Out</div>;
};

const RoomResultCard: React.FC<RoomResultCardProps> = ({ room, onSelect }) => {
    return (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row transition-shadow duration-300 hover:shadow-xl">
            <div className="md:w-5/12">
                <img src={room.imageUrl} alt={room.name} className="w-full h-64 md:h-full object-cover" />
            </div>
            <div className="p-6 flex flex-col justify-between md:w-7/12">
                <div>
                    <div className="flex justify-between items-start">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{room.name}</h2>
                        <AvailabilityBadge availability={room.availability} />
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-gray-600">
                        <UsersIcon className="w-5 h-5 text-primary" />
                        <span>Up to {room.capacity} guests</span>
                    </div>
                    
                    <p className="mt-4 text-gray-600 text-base line-clamp-3">{room.description}</p>
                    
                    <div className="mt-4">
                         <h3 className="font-semibold text-sm mb-2 text-gray-700">Key Amenities:</h3>
                         <div className="flex flex-wrap gap-2">
                            {room.amenities.slice(0, 5).map(amenity => (
                                <span key={amenity} className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded-full">{amenity}</span>
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                     <div className="text-left">
                        <p className="text-sm text-gray-600">Starting from</p>
                        <p className="text-3xl font-bold text-gray-800">${room.pricePerNight}<span className="text-base font-normal">/night</span></p>
                     </div>
                     <button 
                        onClick={() => onSelect(room)} 
                        className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors"
                     >
                        View Details & Book
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoomResultCard;
