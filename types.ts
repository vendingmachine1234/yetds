export interface RoomInfo {
    id: string;
    name: string;
    shortName: string; // e.g., "Room 1"
    capacity: number;
    pricePerNight: number;
    description: string;
    imageUrl: string;
    amenities: string[];
    availability: 'available' | 'few_left' | 'sold_out';
}

export interface SearchCriteria {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    selectedRoomName: string;
}

export interface Activity {
    id: string;
    type: 'booking' | 'signup';
    description: string;
    timestamp: Date;
    amount?: number;
}
