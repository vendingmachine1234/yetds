import React from 'react';

interface ExplorePageProps {
    onNavigateHome: () => void;
}

const destinations = [
    { name: 'Paris, France', image: 'https://picsum.photos/800/600?random=1' },
    { name: 'Kyoto, Japan', image: 'https://picsum.photos/800/600?random=2' },
    { name: 'Santorini, Greece', image: 'https://picsum.photos/800/600?random=3' },
    { name: 'Rome, Italy', image: 'https://picsum.photos/800/600?random=4' },
    { name: 'Maui, Hawaii', image: 'https://picsum.photos/800/600?random=5' },
    { name: 'Bora Bora, French Polynesia', image: 'https://picsum.photos/800/600?random=6' },
];

const ExplorePage: React.FC<ExplorePageProps> = ({ onNavigateHome }) => {
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Explore Our Top Destinations</h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">From vibrant cityscapes to serene natural wonders, discover your next unforgettable journey with us. We've curated a selection of breathtaking locations to inspire your travels.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((dest, index) => (
                        <div key={index} className="relative rounded-lg overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                            <img src={dest.image} alt={dest.name} className="w-full h-80 object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <h3 className="text-white text-2xl font-bold">{dest.name.split(',')[0]}</h3>
                                <p className="text-white/90 text-md">{dest.name.split(',')[1]}</p>
                            </div>
                        </div>
                    ))}
                </div>

                 <div className="text-center mt-16">
                    <button onClick={onNavigateHome} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors text-lg">
                        Start Planning Your Trip
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExplorePage;
