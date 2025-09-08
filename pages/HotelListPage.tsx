import React from 'react';
import type { RoomInfo, SearchCriteria } from '../types';
import RoomResultCard from '../components/hotel/RoomResultCard';
import { BackIcon } from '../components/icons';

interface HotelListPageProps {
    criteria: SearchCriteria;
    rooms: RoomInfo[];
    onSelectRoom: (room: RoomInfo) => void;
    onNavigateHome: () => void;
}

const HotelListPage: React.FC<HotelListPageProps> = ({ criteria, rooms, onSelectRoom, onNavigateHome }) => {
    const totalGuests = criteria.adults + criteria.children;

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <button onClick={onNavigateHome} className="flex items-center gap-2 text-primary font-semibold mb-4 hover:underline">
                        <BackIcon className="w-5 h-5" />
                        New Search
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800">Search Result</h1>
                    <p className="text-gray-600">
                        Showing results for "{criteria.selectedRoomName}" for {totalGuests} guest(s).
                    </p>
                </div>

                <div className="w-full">
                    {rooms.length > 0 ? (
                        <div className="space-y-6">
                            {rooms.map((room) => (
                                <RoomResultCard
                                    key={room.id}
                                    room={room}
                                    onSelect={onSelectRoom}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold">No Room Found</h3>
                            <p className="text-gray-500 mt-2">The selected room could not be found. Please try another search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HotelListPage;
