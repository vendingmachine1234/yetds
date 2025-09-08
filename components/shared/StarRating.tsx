
import React from 'react';
import { StarIcon } from '../icons';

interface StarRatingProps {
    rating: number;
    maxRating?: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = maxRating - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => (
                <StarIcon key={`full-${i}`} className="w-5 h-5 text-secondary fill-current" />
            ))}
            {halfStar && (
                 <div className="relative">
                    <StarIcon className="w-5 h-5 text-gray-300 fill-current" />
                    <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                       <StarIcon className="w-5 h-5 text-secondary fill-current" />
                    </div>
                </div>
            )}
            {[...Array(emptyStars)].map((_, i) => (
                <StarIcon key={`empty-${i}`} className="w-5 h-5 text-gray-300 fill-current" />
            ))}
        </div>
    );
};

export default StarRating;
