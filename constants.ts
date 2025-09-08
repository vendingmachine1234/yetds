import type { RoomInfo } from './types';

export const ROOM_DETAILS: RoomInfo[] = [
  {
    id: 'room-1',
    name: 'Ocean Vista Suite',
    shortName: 'Room 1',
    capacity: 4,
    pricePerNight: 350,
    description: 'A spacious suite offering breathtaking panoramic views of the ocean. Features a private balcony, a king-sized bed, and a comfortable sofa bed. Perfect for families or small groups seeking luxury and comfort.',
    imageUrl: 'https://picsum.photos/seed/ocean-vista/1200/800',
    amenities: ['Ocean View', 'Private Balcony', 'King Bed', 'Sofa Bed', 'Free Wi-Fi', 'Mini Bar', '4K TV'],
    availability: 'available',
  },
  {
    id: 'room-2',
    name: 'Metropolitan Loft',
    shortName: 'Room 2',
    capacity: 4,
    pricePerNight: 320,
    description: 'A stylish, modern loft in the heart of the city. Floor-to-ceiling windows provide stunning cityscapes. Includes a fully-equipped kitchenette and two queen beds.',
    imageUrl: 'https://picsum.photos/seed/metro-loft/1200/800',
    amenities: ['City View', 'Kitchenette', 'Two Queen Beds', 'High-Speed Wi-Fi', 'Smart Home Controls'],
    availability: 'available',
  },
  {
    id: 'room-3',
    name: 'Cozy Garden Retreat',
    shortName: 'Room 3',
    capacity: 2,
    pricePerNight: 180,
    description: 'A charming room with a private patio overlooking a serene garden. Ideal for couples looking for a quiet and romantic getaway. Features a plush queen-sized bed.',
    imageUrl: 'https://picsum.photos/seed/garden-retreat/1200/800',
    amenities: ['Garden View', 'Private Patio', 'Queen Bed', 'Free Wi-Fi', 'Coffee Maker'],
    availability: 'few_left',
  },
  {
    id: 'room-4',
    name: 'The Executive King',
    shortName: 'Room 4',
    capacity: 2,
    pricePerNight: 250,
    description: 'Designed for the business traveler, this room offers a large work desk, ergonomic chair, and high-speed internet. Unwind after a long day in the comfortable king-sized bed.',
    imageUrl: 'https://picsum.photos/seed/exec-king/1200/800',
    amenities: ['Work Desk', 'King Bed', 'High-Speed Wi-Fi', 'Nespresso Machine', 'Iron & Board'],
    availability: 'available',
  },
  {
    id: 'room-5',
    name: 'Family Fun Bunk Room',
    shortName: 'Room 5',
    capacity: 4,
    pricePerNight: 280,
    description: 'The perfect room for a family adventure! Features a queen bed for parents and a separate bunk bed area for the kids, plus a variety of board games and a gaming console.',
    imageUrl: 'https://picsum.photos/seed/family-bunk/1200/800',
    amenities: ['Bunk Beds', 'Queen Bed', 'Gaming Console', 'Free Wi-Fi', 'Microwave'],
    availability: 'sold_out',
  },
  {
    id: 'room-6',
    name: 'The Minimalist Queen',
    shortName: 'Room 6',
    capacity: 2,
    pricePerNight: 160,
    description: 'A clean, simple, and elegant room for the modern traveler. This room focuses on the essentials, providing a comfortable queen bed and a clutter-free environment.',
    imageUrl: 'https://picsum.photos/seed/minimal-queen/1200/800',
    amenities: ['Queen Bed', 'Free Wi-Fi', 'Walk-in Shower', 'USB Charging Ports'],
    availability: 'available',
  },
  {
    id: 'room-7',
    name: 'Honeymoon Hideaway',
    shortName: 'Room 7',
    capacity: 2,
    pricePerNight: 450,
    description: 'The ultimate romantic escape. This luxurious room features a four-poster king bed, a jacuzzi tub for two, and a private balcony with stunning sunset views.',
    imageUrl: 'https://picsum.photos/seed/honeymoon/1200/800',
    amenities: ['Sunset View', 'Private Balcony', 'Jacuzzi Tub', 'King Bed', 'Champagne on Arrival'],
    availability: 'few_left',
  },
  {
    id: 'room-8',
    name: 'The Adventurer\'s Basecamp',
    shortName: 'Room 8',
    capacity: 4,
    pricePerNight: 290,
    description: 'A rustic and comfortable room with two double beds and plenty of space for gear. Located near major hiking trails, it\'s the perfect starting point for your adventures.',
    imageUrl: 'https://picsum.photos/seed/basecamp/1200/800',
    amenities: ['Two Double Beds', 'Gear Storage', 'Boot Dryer', 'Trail Maps Included', 'Pet-Friendly'],
    availability: 'available',
  },
  {
    id: 'room-9',
    name: 'Serenity Studio',
    shortName: 'Room 9',
    capacity: 2,
    pricePerNight: 210,
    description: 'A peaceful studio designed for relaxation and mindfulness. Features a queen bed, a yoga mat, and aromatherapy diffuser to help you find your inner peace.',
    imageUrl: 'https://picsum.photos/seed/serenity/1200/800',
    amenities: ['Yoga Mat', 'Aromatherapy', 'Queen Bed', 'Sound Machine', 'Herbal Teas'],
    availability: 'available',
  },
];

export const ROOM_OPTIONS = ROOM_DETAILS.map(room => ({
    id: room.id,
    name: `${room.shortName} - ${room.capacity} guest`,
    capacity: room.capacity,
}));

// Fix: Add missing constants for property types and amenities used in the FilterSidebar component.
export const PROPERTY_TYPES: string[] = ['Hotel', 'Apartment', 'Resort', 'Villa', 'Cabin'];

const allAmenities = ROOM_DETAILS.flatMap(room => room.amenities);
const uniqueAmenities = [...new Set(allAmenities)].sort();

export const ALL_AMENITIES = uniqueAmenities.map(amenity => ({
    name: amenity,
}));
