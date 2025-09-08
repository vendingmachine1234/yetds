import React from 'react';

interface AboutPageProps {
    onNavigateHome: () => void;
}

const teamMembers = [
    { name: 'Alex Johnson', title: 'CEO & Founder', image: 'https://picsum.photos/400/400?random=7' },
    { name: 'Maria Garcia', title: 'Lead AI Engineer', image: 'https://picsum.photos/400/400?random=8' },
    { name: 'David Chen', title: 'Head of Product', image: 'https://picsum.photos/400/400?random=9' },
    { name: 'Sarah Lee', title: 'UX/UI Design Lead', image: 'https://picsum.photos/400/400?random=10' },
];

const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Gemini Hotel Finder</h1>
                    <p className="text-lg md:text-xl text-gray-600">
                        We are a team of innovators, travelers, and technologists passionate about simplifying the world of travel. Our mission is to harness the power of artificial intelligence to create seamless, personalized, and unforgettable booking experiences for everyone.
                    </p>
                </div>

                <div className="bg-white p-10 rounded-lg shadow-md mb-16">
                     <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Meet Our Team</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="text-center">
                                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg object-cover" />
                                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                                <p className="text-primary">{member.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-lg text-gray-600 mb-8">Let us help you find the perfect place to stay.</p>
                    <button onClick={onNavigateHome} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors text-lg">
                        Book Your Next Adventure
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
