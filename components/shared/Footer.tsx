
import React from 'react';
import { BuildingIcon } from '../icons';

const Footer: React.FC = () => {
    const footerLinks = {
        'Company': ['About Us', 'Careers', 'Press', 'Blog'],
        'Support': ['Contact Us', 'FAQ', 'Cancellation Policy', 'Site Map'],
        'Partners': ['List Your Property', 'Partner Login', 'Affiliates'],
        'Legal': ['Privacy Policy', 'Terms of Service', 'Cookie Policy']
    };

    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    <div className="col-span-2 md:col-span-1 mb-6 md:mb-0">
                         <div className="flex items-center gap-2">
                            <BuildingIcon className="w-8 h-8 text-secondary"/>
                            <h1 className="text-xl font-bold">Gemini Hotel Finder</h1>
                        </div>
                        <p className="text-gray-400 mt-4 text-sm">Your AI-powered travel partner.</p>
                    </div>
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 className="font-bold tracking-wider uppercase">{title}</h3>
                            <ul className="mt-4 space-y-2">
                                {links.map(link => (
                                    <li key={link}><a href="#" className="text-gray-400 hover:text-white transition-colors">{link}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Gemini Hotel Finder. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
