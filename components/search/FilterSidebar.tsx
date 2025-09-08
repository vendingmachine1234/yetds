import React, { useState, useEffect } from 'react';
import { ALL_AMENITIES, PROPERTY_TYPES } from '../../constants';

export interface FilterState {
    priceRange: [number, number];
    propertyTypes: string[];
    amenities: string[];
    minRating: number;
}

interface FilterSidebarProps {
    onFilterChange: (filters: FilterState) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ onFilterChange }) => {
    const [price, setPrice] = useState(1000);
    const [selectedPropTypes, setSelectedPropTypes] = useState<string[]>([]);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [rating, setRating] = useState(0);

    useEffect(() => {
        onFilterChange({
            priceRange: [0, price],
            propertyTypes: selectedPropTypes,
            amenities: selectedAmenities,
            minRating: rating,
        });
    }, [price, selectedPropTypes, selectedAmenities, rating, onFilterChange]);

    const handlePropTypeChange = (propType: string) => {
        setSelectedPropTypes(prev =>
            prev.includes(propType) ? prev.filter(p => p !== propType) : [...prev, propType]
        );
    };
    
    const handleAmenityChange = (amenity: string) => {
        setSelectedAmenities(prev =>
            prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
        );
    };
    
    return (
        <div className="bg-white p-6 rounded-lg shadow space-y-6 sticky top-24">
            <h2 className="text-xl font-bold border-b pb-2">Filter & Sort</h2>

            <div>
                <h3 className="font-semibold mb-2">Max Price</h3>
                <input
                    type="range"
                    min="50"
                    max="1000"
                    step="10"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>$0</span>
                    <span className="font-bold">${price}</span>
                    <span>$1000+</span>
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2">Rating</h3>
                <div className="flex justify-between">
                    {[1, 2, 3, 4, 5].map(star => (
                        <button
                            key={star}
                            onClick={() => setRating(rating === star ? 0 : star)}
                            className={`px-3 py-1 border rounded ${rating >= star ? 'bg-primary text-white border-primary' : 'bg-white'}`}
                        >
                            {star}+
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2">Property Type</h3>
                <div className="space-y-2">
                    {PROPERTY_TYPES.map(type => (
                        <label key={type} className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedPropTypes.includes(type)}
                                onChange={() => handlePropTypeChange(type)}
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <span>{type}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-semibold mb-2">Amenities</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                    {ALL_AMENITIES.map(amenity => (
                         <label key={amenity.name} className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedAmenities.includes(amenity.name)}
                                onChange={() => handleAmenityChange(amenity.name)}
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <span>{amenity.name}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FilterSidebar;
