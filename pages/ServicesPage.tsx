import React from 'react';
import { SparklesIcon, CreditCardIcon, PhoneIcon, BookOpenIcon } from '../components/icons';

interface ServicesPageProps {
    onNavigateHome: () => void;
}

const services = [
    {
        icon: <SparklesIcon className="w-10 h-10 text-primary" />,
        title: 'AI-Powered Recommendations',
        description: 'Our advanced Gemini-powered AI analyzes your preferences to suggest the perfect hotels, ensuring a personalized and delightful travel experience.'
    },
    {
        icon: <CreditCardIcon className="w-10 h-10 text-primary" />,
        title: 'Seamless & Secure Booking',
        description: 'Enjoy a hassle-free booking process with transparent pricing and secure payment gateways. Your dream stay is just a few clicks away.'
    },
    {
        icon: <PhoneIcon className="w-10 h-10 text-primary" />,
        title: '24/7 Customer Support',
        description: 'Our dedicated support team is available around the clock to assist you with any questions or concerns, before, during, and after your trip.'
    },
    {
        icon: <BookOpenIcon className="w-10 h-10 text-primary" />,
        title: 'Curated Travel Guides',
        description: 'Unlock local secrets with our AI-generated travel guides. Discover the best attractions, dining, and activities for your destination.'
    }
];

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigateHome }) => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">How We Elevate Your Travel</h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">At Gemini Hotel Finder, we blend cutting-edge technology with a passion for travel to offer you unparalleled service and convenience.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {services.map((service, index) => (
                        <div key={index} className="flex items-start gap-6 p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                            <div className="flex-shrink-0 bg-primary/10 p-4 rounded-full">
                                {service.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{service.title}</h3>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="text-center mt-16">
                    <button onClick={onNavigateHome} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors text-lg">
                        Find Your Perfect Stay
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
