import React, { useState } from 'react';
import type { RoomInfo } from '../types';
import BookingModal from '../components/booking/BookingModal';
import { BackIcon, MapPinIcon, CheckCircleIcon, UsersIcon } from '../components/icons';

interface HotelDetailPageProps {
    room: RoomInfo;
    onBack: () => void;
    onBookingConfirmed: (details: { roomName: string; guestName: string; price: number; }) => void;
}

const AmenityItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex items-center gap-2 text-gray-700 bg-gray-100 px-3 py-2 rounded-md">
        <CheckCircleIcon className="w-5 h-5 text-primary" />
        <span className="font-medium">{children}</span>
    </div>
);

const HotelDetailPage: React.FC<HotelDetailPageProps> = ({ room, onBack, onBookingConfirmed }) => {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const handleBookNow = () => {
        if (room.availability !== 'sold_out') {
            setIsBookingOpen(true);
        }
    };
    
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-8">
                <button onClick={onBack} className="flex items-center gap-2 text-primary font-semibold mb-6 hover:underline">
                    <BackIcon className="w-5 h-5" />
                    Back to result
                </button>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800 mt-2">{room.name}</h1>
                        <div className="flex items-center gap-2 mt-2 text-gray-600">
                            <UsersIcon className="w-5 h-5 text-primary" />
                            <span>Up to {room.capacity} guests</span>
                        </div>
                    </div>
                    <div className="text-left md:text-right mt-4 md:mt-0">
                        <p className="text-2xl font-bold text-gray-800">${room.pricePerNight}<span className="text-base font-normal">/night</span></p>
                    </div>
                </div>

                {/* Image */}
                 <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
                    <img src={room.imageUrl} alt={room.name} className="w-full h-full object-cover max-h-[500px]" />
                 </div>

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="w-full lg:w-3/5">
                        {/* Description */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold border-b pb-2 mb-4">About this room</h2>
                            <p className="text-gray-700 whitespace-pre-line">{room.description}</p>
                        </div>
                        
                        {/* Amenities */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-bold border-b pb-2 mb-4">What this place offers</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {room.amenities.map(amenity => <AmenityItem key={amenity}>{amenity}</AmenityItem>)}
                            </div>
                        </div>
                    </div>
                    
                    <div className="w-full lg:w-2/5 space-y-8">
                         {/* Booking Card */}
                        <div className="bg-gray-50 p-6 rounded-lg shadow-md sticky top-24">
                            <h3 className="text-xl font-bold mb-4">Book your stay</h3>
                            <p className="text-3xl font-bold text-gray-900">${room.pricePerNight} <span className="text-base font-normal text-gray-600">/ night</span></p>
                            
                             <div className="mt-4 text-sm font-bold">
                                {room.availability === 'available' && <p className="text-green-600">Available</p>}
                                {room.availability === 'few_left' && <p className="text-orange-500">Only a few left!</p>}
                                {room.availability === 'sold_out' && <p className="text-red-600">Sold Out</p>}
                            </div>

                            <button
                                onClick={handleBookNow}
                                disabled={room.availability === 'sold_out'}
                                className="mt-6 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {isBookingOpen && <BookingModal room={room} onClose={() => setIsBookingOpen(null)} onBookingConfirmed={onBookingConfirmed} />}
        </div>
    );
};

export default HotelDetailPage;
