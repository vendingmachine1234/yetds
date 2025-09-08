import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import BookingSidebar from '../components/booking/BookingSidebar';
import type { UserRole } from '../App';
import type { SearchCriteria } from '../types';

type ClientView = 'home' | 'list' | 'details' | 'explore' | 'services' | 'about';

interface ClientLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: ClientView) => void;
    userRole: UserRole | null;
    userName: string | null;
    onLoginSuccess: (role: UserRole, isSignup: boolean, name?: string) => void;
    onLogout: () => void;
    onSwitchToAdmin: () => void;
    error: string | null;
    isBookingSidebarOpen: boolean;
    onToggleBookingSidebar: () => void;
    onSearch: (criteria: SearchCriteria) => void;
}

const ClientLayout: React.FC<ClientLayoutProps> = ({
    children,
    onNavigate,
    userRole,
    userName,
    onLoginSuccess,
    onLogout,
    onSwitchToAdmin,
    error,
    isBookingSidebarOpen,
    onToggleBookingSidebar,
    onSearch
}) => {
    return (
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Header
                onNavigate={onNavigate}
                userRole={userRole}
                userName={userName}
                onLoginSuccess={onLoginSuccess}
                onLogout={onLogout}
                onSwitchToAdmin={onSwitchToAdmin}
                onToggleBookingSidebar={onToggleBookingSidebar}
            />
            <main className="flex-grow">
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 container mx-auto my-4" role="alert">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}
                {children}
            </main>
            <Footer />
            <BookingSidebar 
                isOpen={isBookingSidebarOpen}
                onClose={onToggleBookingSidebar}
                onSearch={onSearch}
            />
        </div>
    );
};

export default ClientLayout;