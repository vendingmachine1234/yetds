import React, { useState, useEffect } from 'react';
import type { RoomInfo } from '../../types';
import { XMarkIcon, UsersIcon, EnvelopeIcon, PhoneIcon, CheckCircleIcon } from '../icons';

interface BookingModalProps {
    room: RoomInfo;
    onClose: () => void;
    onBookingConfirmed: (details: { roomName: string; guestName: string; price: number; }) => void;
}

const FormInput: React.FC<{ id: string, label: string, type: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, required?: boolean, icon: React.ReactNode }> = ({ id, label, type, value, onChange, required, icon }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                {icon}
            </div>
            <input type={type} id={id} value={value} onChange={onChange} className="block w-full rounded-md border-gray-300 pl-10 shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5" required={required} />
        </div>
    </div>
);


const BookingModal: React.FC<BookingModalProps> = ({ room, onClose, onBookingConfirmed }) => {
    const [step, setStep] = useState(1);
    const [numRooms, setNumRooms] = useState(1);
    const [numGuests, setNumGuests] = useState(1);
    const [guestNames, setGuestNames] = useState('');
    const [guestEmail, setGuestEmail] = useState('');
    const [guestPhone, setGuestPhone] = useState('');

    const totalPrice = room.pricePerNight * numRooms;

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onBookingConfirmed({
            roomName: room.name,
            guestName: guestNames.split('\n')[0], // Use first name for activity feed
            price: totalPrice,
        });
        setStep(2);
    };

    const renderContent = () => {
        if (step === 2) {
            return (
                <div className="flex flex-col items-center justify-center text-center p-6 h-full">
                    <CheckCircleIcon className="w-16 h-16 text-green-500 mb-4" />
                    <h2 className="text-2xl font-bold text-green-600 mb-4">Booking Confirmed!</h2>
                    <p>Thank you, your booking is complete.</p>
                    <p className="mt-2 text-gray-600">A confirmation has been sent to <strong>{guestEmail}</strong>.</p>
                    <p className="mt-4 font-semibold">You're all set to stay in the {room.name}.</p>
                    <button onClick={onClose} className="mt-8 bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark w-full">
                        Done
                    </button>
                </div>
            );
        }

        return (
            <div className="flex flex-col h-full">
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 id="booking-sidebar-title" className="text-xl font-bold text-gray-800">Complete Your Booking</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800" aria-label="Close booking panel">
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
                    <div className="p-6 space-y-6">
                        <div>
                            <h3 className="font-bold text-lg text-primary">{room.name}</h3>
                            <p className="text-sm text-gray-500">Up to {room.capacity} guests</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="numRooms" className="block text-sm font-medium text-gray-700 mb-1">Number of Rooms</label>
                                <select id="numRooms" value={numRooms} onChange={e => setNumRooms(Number(e.target.value))} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5">
                                    {[...Array(5)].map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="numGuests" className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                                <input type="number" id="numGuests" min="1" max={room.capacity * numRooms} value={numGuests} onChange={e => setNumGuests(Number(e.target.value))} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-2.5" />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="guestNames" className="block text-sm font-medium text-gray-700 mb-1">Full Name(s) of Guests</label>
                            <textarea id="guestNames" value={guestNames} onChange={e => setGuestNames(e.target.value)} rows={3} className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" placeholder="Please list all guest names" required></textarea>
                        </div>

                        <div className="space-y-4">
                             <FormInput id="email" label="Contact Email" type="email" value={guestEmail} onChange={e => setGuestEmail(e.target.value)} required icon={<EnvelopeIcon className="h-5 w-5 text-gray-400" />} />
                             <FormInput id="phone" label="Contact Phone" type="tel" value={guestPhone} onChange={e => setGuestPhone(e.target.value)} required icon={<PhoneIcon className="h-5 w-5 text-gray-400" />} />
                        </div>

                        <div>
                            <h4 className="text-sm font-medium text-gray-700">Cancellation Policy</h4>
                            <p className="mt-1 text-sm text-gray-500 bg-gray-50 p-3 rounded-md border">Free cancellation up to 24 hours before check-in.</p>
                        </div>

                    </div>
                    <div className="p-6 border-t mt-auto sticky bottom-0 bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-medium">Total Price</span>
                            <span className="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
                        </div>
                        <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-md flex items-center justify-center gap-2 transition-colors">
                            Confirm and Book
                        </button>
                    </div>
                </form>
            </div>
        )
    }

    return (
        <>
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <div
                className="fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out"
                role="dialog"
                aria-modal="true"
                aria-labelledby="booking-sidebar-title"
            >
                {renderContent()}
            </div>
        </>
    );
};

export default BookingModal;
