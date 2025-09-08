import React, { useState, useMemo, useRef, useEffect } from 'react';
import type { SearchCriteria } from '../../types';
import { CalendarIcon, UsersIcon, SearchIcon, ChevronDownIcon, HomeIcon } from '../icons';
import GuestControl from '../shared/GuestControl';
import { ROOM_OPTIONS } from '../../constants';

interface SearchBarProps {
    onSearch: (criteria: SearchCriteria) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [checkIn, setCheckIn] = useState(new Date().toISOString().split('T')[0]);
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const [checkOut, setCheckOut] = useState(tomorrow.toISOString().split('T')[0]);
    
    const [selectedRoomId, setSelectedRoomId] = useState<string>('');
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [isGuestPopoverOpen, setIsGuestPopoverOpen] = useState(false);
    const guestPopoverRef = useRef<HTMLDivElement>(null);

    const selectedRoom = useMemo(() => {
        return ROOM_OPTIONS.find(r => r.id === selectedRoomId);
    }, [selectedRoomId]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (guestPopoverRef.current && !guestPopoverRef.current.contains(event.target as Node)) {
                setIsGuestPopoverOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [guestPopoverRef]);

    const handleRoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const roomId = e.target.value;
        setSelectedRoomId(roomId);
        // Reset guests when room changes
        setAdults(1);
        setChildren(0);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRoom) return;
        setIsGuestPopoverOpen(false);
        onSearch({ 
            checkIn, 
            checkOut, 
            adults, 
            children, 
            selectedRoomName: selectedRoom.name 
        });
    };

    const totalGuests = adults + children;
    const isAtCapacity = selectedRoom ? totalGuests >= selectedRoom.capacity : true;

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            
            <div className="relative col-span-1 md:col-span-3">
                <label htmlFor="room-select" className="block text-sm font-medium text-gray-700 mb-1">Select Room</label>
                <div className="relative">
                    <HomeIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"/>
                    <select 
                        id="room-select"
                        value={selectedRoomId}
                        onChange={handleRoomChange}
                        required
                        className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
                    >
                       <option value="" disabled>Choose a room...</option>
                       {ROOM_OPTIONS.map(room => (
                           <option key={room.id} value={room.id}>{room.name}</option>
                       ))}
                    </select>
                    <ChevronDownIcon className="absolute top-1/2 right-3 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
            </div>
            
             <div className="relative col-span-1 md:col-span-3" ref={guestPopoverRef}>
                <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                <button
                    type="button"
                    onClick={() => {
                        if (selectedRoomId) setIsGuestPopoverOpen(p => !p);
                    }}
                    disabled={!selectedRoomId}
                    className="w-full text-left pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary flex justify-between items-center disabled:bg-gray-50 disabled:cursor-not-allowed"
                >
                    <UsersIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"/>
                    <span className="text-gray-800 truncate">
                        {`${adults} Adult${adults !== 1 ? 's' : ''}${children > 0 ? `, ${children} Child${children !== 1 ? 'ren' : ''}` : ''}`}
                    </span>
                    <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${isGuestPopoverOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isGuestPopoverOpen && (
                    <div className="absolute top-full mt-2 w-72 bg-white rounded-lg shadow-lg p-4 z-20 space-y-3 border">
                        <GuestControl 
                            label="Adults" 
                            value={adults} 
                            onDecrement={() => setAdults(v => Math.max(1, v - 1))} 
                            onIncrement={() => setAdults(v => v + 1)}
                            min={1} 
                            incrementDisabled={isAtCapacity}
                        />
                        <GuestControl 
                            label="Children" 
                            value={children} 
                            onDecrement={() => setChildren(v => Math.max(0, v - 1))} 
                            onIncrement={() => setChildren(v => v + 1)}
                            min={0}
                            incrementDisabled={isAtCapacity}
                        />
                    </div>
                )}
            </div>
            
            <div className="relative col-span-1 md:col-span-2">
                <label htmlFor="checkin" className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                <input
                    id="checkin"
                    type="date"
                    value={checkIn}
                    onChange={e => setCheckIn(e.target.value)}
                    className="w-full py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary px-3"
                    required
                />
            </div>

            <div className="relative col-span-1 md:col-span-2">
                 <label htmlFor="checkout" className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                <input
                    id="checkout"
                    type="date"
                    value={checkOut}
                    onChange={e => setCheckOut(e.target.value)}
                    className="w-full py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary px-3"
                    required
                />
            </div>

            <button
                type="submit"
                disabled={!selectedRoomId}
                className="col-span-1 md:col-span-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors disabled:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed h-[50px]"
            >
                <SearchIcon className="w-5 h-5"/>
                <span>Search</span>
            </button>
        </form>
    );
};

export default SearchBar;
