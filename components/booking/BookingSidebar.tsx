import React, { useState, useEffect, useMemo, useRef } from 'react';
import type { SearchCriteria } from '../../types';
import { CalendarIcon, SearchIcon, XMarkIcon, ChevronDownIcon } from '../icons';
import GuestControl from '../shared/GuestControl';
import { ROOM_OPTIONS } from '../../constants';

interface BookingSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onSearch: (criteria: SearchCriteria) => void;
}

const BookingSidebar: React.FC<BookingSidebarProps> = ({ isOpen, onClose, onSearch }) => {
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
    
    const handleRoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const roomId = e.target.value;
        setSelectedRoomId(roomId);
        setAdults(1);
        setChildren(0);
    };

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        const handleClickOutside = (event: MouseEvent) => {
            if (guestPopoverRef.current && !guestPopoverRef.current.contains(event.target as Node)) {
                setIsGuestPopoverOpen(false);
            }
        };
        
        if (isOpen) {
            window.addEventListener('keydown', handleEsc);
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [onClose, isOpen, guestPopoverRef]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRoom) return;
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
        <>
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <div
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-sidebar-title"
            >
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-6 border-b">
                        <h2 id="booking-sidebar-title" className="text-xl font-bold text-gray-800">Plan Your Trip</h2>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label="Close booking panel">
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto flex-grow">
                        
                        <div>
                            <label htmlFor="sb-room-select" className="block text-sm font-medium text-gray-700 mb-1">Select Room</label>
                            <select 
                                id="sb-room-select"
                                value={selectedRoomId}
                                onChange={handleRoomChange}
                                required
                                className="w-full py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                               <option value="" disabled>Choose a room...</option>
                               {ROOM_OPTIONS.map(room => (
                                   <option key={room.id} value={room.id}>{room.name}</option>
                               ))}
                            </select>
                        </div>

                         <div className={`relative transition-opacity duration-300 ${!selectedRoomId ? 'opacity-50' : 'opacity-100'}`} ref={guestPopoverRef}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                            <button
                                type="button"
                                onClick={() => {
                                    if (selectedRoomId) setIsGuestPopoverOpen(p => !p);
                                }}
                                disabled={!selectedRoomId}
                                className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary flex justify-between items-center disabled:bg-gray-50 disabled:cursor-not-allowed"
                            >
                                <span className="text-gray-800">
                                    {`${adults} Adult${adults !== 1 ? 's' : ''}${children > 0 ? `, ${children} Child${children !== 1 ? 'ren' : ''}` : ''}`}
                                </span>
                                <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform ${isGuestPopoverOpen ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {isGuestPopoverOpen && (
                                <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg p-4 z-20 space-y-3 border">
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

                        <div>
                            <label htmlFor="sb-checkin" className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
                            <div className="relative">
                                <CalendarIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input id="sb-checkin" type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                            </div>
                        </div>

                         <div>
                            <label htmlFor="sb-checkout" className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
                            <div className="relative">
                                <CalendarIcon className="absolute top-1/2 left-3 -translate-y-1/2 w-5 h-5 text-gray-400"/>
                                <input id="sb-checkout" type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" required />
                            </div>
                        </div>
                    </form>
                    <div className="p-6 border-t mt-auto">
                        <button type="submit" onClick={handleSubmit} disabled={!selectedRoomId} className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                            <SearchIcon className="w-5 h-5"/>
                            <span>Search Hotels</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BookingSidebar;