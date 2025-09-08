import React, { useState } from 'react';
import { BuildingIcon, UserCircleIcon, ChevronDownIcon, LogoutIcon, Bars3Icon, XMarkIcon } from '../icons';
import AuthModal from '../auth/AuthModal';
import type { UserRole } from '../../App';

type ClientView = 'home' | 'list' | 'details' | 'explore' | 'services' | 'about';

interface HeaderProps {
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLoginSuccess: (role: UserRole, isSignup: boolean, name?: string) => void;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    onToggleBookingSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, userRole, userName, onLoginSuccess, onLogout, onSwitchToAdmin, onToggleBookingSidebar }) => {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [isExploreDropdownOpen, setIsExploreDropdownOpen] = useState(false);
    const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks: { name: string; view: ClientView }[] = [
        { name: 'Explore Destinations', view: 'explore' },
        { name: 'Our Services', view: 'services' },
        { name: 'About Us', view: 'about' },
    ];
    
    const handleLogout = () => {
        onLogout();
        setIsUserDropdownOpen(false);
        setIsMobileMenuOpen(false);
    };

    const handleMobileNav = (view: ClientView) => {
        onNavigate(view);
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
                <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                    {/* Logo */}
                    <div 
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => onNavigate('home')}
                        aria-label="Go to homepage"
                    >
                        <BuildingIcon className="w-8 h-8 text-primary"/>
                        <h1 className="text-lg font-semibold text-gray-800 hidden sm:block">Gemini Hotel Finder</h1>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        {/* Desktop Navigation & Auth */}
                        <div className="hidden md:flex items-center gap-6">
                            <nav className="flex items-center">
                                 <div className="relative" onMouseEnter={() => setIsExploreDropdownOpen(true)} onMouseLeave={() => setIsExploreDropdownOpen(false)}>
                                    <button className="flex items-center gap-1 text-gray-600 hover:text-primary font-medium transition-colors">
                                        <span>Explore</span>
                                        <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isExploreDropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {isExploreDropdownOpen && (
                                        <div className="absolute top-full mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-40 ring-1 ring-black ring-opacity-5">
                                            {navLinks.map(link => (
                                                <a key={link.view} href="#" onClick={(e) => { e.preventDefault(); onNavigate(link.view); setIsExploreDropdownOpen(false); }} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{link.name}</a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </nav>
                             {userRole ? (
                                <div className="flex items-center gap-4">
                                     {userRole === 'admin' && (
                                         <button onClick={onSwitchToAdmin} className="text-gray-600 hover:text-primary font-medium transition-colors">Admin Panel</button>
                                     )}
                                     <div className="relative">
                                         <button onClick={() => setIsUserDropdownOpen(p => !p)} className="flex items-center gap-2" aria-label="User menu">
                                             <UserCircleIcon className="w-8 h-8 text-gray-600" />
                                             {userName && <span className="font-medium hidden sm:block truncate max-w-[120px]">{userName}</span>}
                                         </button>
                                         {isUserDropdownOpen && (
                                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-40 ring-1 ring-black ring-opacity-5">
                                                <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                                     <LogoutIcon className="w-5 h-5 text-gray-500" />
                                                     <span>Sign Out</span>
                                                </button>
                                            </div>
                                         )}
                                     </div>
                                </div>
                             ) : (
                                <button onClick={() => setIsAuthModalOpen(true)} className="text-gray-600 hover:text-primary font-medium transition-colors">Sign In</button>
                            )}
                        </div>

                        {/* Book Now Button (Always Visible) */}
                         <button onClick={onToggleBookingSidebar} className="bg-primary text-white font-semibold py-2 px-5 rounded-md hover:bg-primary-dark transition-colors">Book Now</button>

                        {/* Mobile Menu Trigger */}
                        <div className="md:hidden">
                            <button onClick={() => setIsMobileMenuOpen(true)} className="p-1 text-gray-600 hover:text-primary" aria-label="Open menu">
                                <Bars3Icon className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Panel */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 bg-white z-50 flex flex-col md:hidden" role="dialog" aria-modal="true">
                    {/* Menu Header */}
                    <div className="flex justify-between items-center px-6 py-3 border-b">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleMobileNav('home')}><BuildingIcon className="w-8 h-8 text-primary"/><h1 className="text-lg font-semibold text-gray-800">Gemini Hotel Finder</h1></div>
                        <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="p-2"><XMarkIcon className="w-6 h-6 text-gray-600" /></button>
                    </div>
                    {/* Menu Content */}
                    <div className="p-6 flex flex-col flex-grow">
                        <nav className="flex flex-col gap-5 mb-8">
                            {navLinks.map(link => ( <a key={link.view} href="#" onClick={e => { e.preventDefault(); handleMobileNav(link.view); }} className="text-lg text-gray-700 hover:text-primary font-medium">{link.name}</a>))}
                        </nav>
                        <div className="mt-auto border-t pt-6 space-y-4">
                            {userRole ? (
                                <>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2"><UserCircleIcon className="w-8 h-8 text-gray-600" /><span className="font-medium truncate max-w-[150px]">{userName}</span></div>
                                        <button onClick={handleLogout} className="text-gray-600 hover:text-primary p-2"><LogoutIcon className="w-6 h-6" /></button>
                                    </div>
                                    {userRole === 'admin' && (<button onClick={() => {onSwitchToAdmin(); setIsMobileMenuOpen(false);}} className="w-full text-center text-primary font-medium border border-primary py-2.5 rounded-md hover:bg-primary/5">Admin Panel</button>)}
                                </>
                            ) : (
                                <button onClick={() => { setIsAuthModalOpen(true); setIsMobileMenuOpen(false); }} className="w-full bg-primary text-white font-semibold py-3 px-5 rounded-md hover:bg-primary-dark">Sign In</button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {isAuthModalOpen && ( <AuthModal onClose={() => setIsAuthModalOpen(false)} onLoginSuccess={(role, isSignup, name) => { onLoginSuccess(role, isSignup, name); setIsAuthModalOpen(false); }}/>)}
        </>
    );
};

export default Header;
