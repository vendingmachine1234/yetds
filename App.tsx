import React, { useState, useCallback, useMemo } from 'react';
import type { RoomInfo, SearchCriteria, Activity } from './types';
import { ROOM_DETAILS, ROOM_OPTIONS } from './constants';
import ClientLayout from './layouts/ClientLayout';
import AdminLayout from './layouts/AdminLayout';
import HomePage from './pages/HomePage';
import HotelListPage from './pages/HotelListPage';
import HotelDetailPage from './pages/HotelDetailPage';
import ExplorePage from './pages/ExplorePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

type ClientView = 'home' | 'list' | 'details' | 'explore' | 'services' | 'about';
export type AdminView = 'dashboard' | 'bookings' | 'users' | 'settings';
export type UserRole = 'user' | 'admin';

const App: React.FC = () => {
    const [clientView, setClientView] = useState<ClientView>('home');
    const [adminView, setAdminView] = useState<AdminView>('dashboard');
    const [appSection, setAppSection] = useState<'client' | 'admin'>('client');
    
    const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
    const [searchResults, setSearchResults] = useState<RoomInfo[]>([]);
    const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
    
    const [userRole, setUserRole] = useState<UserRole | null>(null);
    const [userName, setUserName] = useState<string | null>(null);
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isBookingSidebarOpen, setIsBookingSidebarOpen] = useState(false);
    
    const addActivity = useCallback((activity: Omit<Activity, 'id' | 'timestamp'>) => {
        const newActivity: Activity = {
            ...activity,
            id: new Date().toISOString() + Math.random(),
            timestamp: new Date(),
        };
        setActivities(prev => [newActivity, ...prev]);
    }, []);

    const handleLoginSuccess = useCallback((role: UserRole, isSignup: boolean, name?: string) => {
        setUserRole(role);
        setUserName(name || null);
        if (role === 'admin') {
            setAppSection('admin');
            setAdminView('dashboard');
        }
        if (isSignup && name) {
            addActivity({ type: 'signup', description: `New user ${name} created an account.` });
        }
    }, [addActivity]);
    
    const handleLogout = useCallback(() => {
        setUserRole(null);
        setUserName(null);
        setAppSection('client');
        setClientView('home');
    }, []);

    const handleSwitchToAdmin = useCallback(() => {
        if (userRole === 'admin') {
            setAppSection('admin');
        }
    }, [userRole]);

    const handleSwitchToClient = useCallback(() => {
        setAppSection('client');
        setClientView('home');
    }, []);
    
    const handleToggleBookingSidebar = useCallback(() => {
        setIsBookingSidebarOpen(prev => !prev);
    }, []);

    const handleBookingConfirmed = useCallback((details: { roomName: string; guestName: string; price: number; }) => {
        addActivity({
            type: 'booking',
            description: `${details.guestName} booked the ${details.roomName}.`,
            amount: details.price,
        });
    }, [addActivity]);

    const handleNavigate = useCallback((targetView: ClientView) => {
        if (targetView !== 'list' && targetView !== 'details') {
            setSearchCriteria(null);
            setSearchResults([]);
            setSelectedRoom(null);
        }
        setClientView(targetView);
        window.scrollTo(0, 0);
    }, []);
    
    const handleAdminNavigate = useCallback((targetView: AdminView) => {
        setAdminView(targetView);
    }, []);

    const handleSearch = useCallback((criteria: SearchCriteria) => {
        setIsBookingSidebarOpen(false);
        setSearchCriteria(criteria);
        setSelectedRoom(null);

        const roomOption = ROOM_OPTIONS.find(r => r.name === criteria.selectedRoomName);
        const roomDetail = ROOM_DETAILS.find(r => r.id === roomOption?.id);
        
        setSearchResults(roomDetail ? [roomDetail] : []);
        setClientView('list');
    }, []);

    const handleSelectRoom = useCallback((room: RoomInfo) => {
        window.scrollTo(0, 0);
        setSelectedRoom(room);
        setClientView('details');
    }, []);

    const handleBackToList = () => {
        setSelectedRoom(null);
        setClientView('list');
    };

    const renderClientContent = useMemo(() => {
        switch(clientView) {
            case 'explore':
                return <ExplorePage onNavigateHome={() => handleNavigate('home')} />;
            case 'services':
                return <ServicesPage onNavigateHome={() => handleNavigate('home')} />;
            case 'about':
                return <AboutPage onNavigateHome={() => handleNavigate('home')} />;
            case 'details':
                 if (selectedRoom) {
                    return (
                        <HotelDetailPage
                            room={selectedRoom}
                            onBack={handleBackToList}
                            onBookingConfirmed={handleBookingConfirmed}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'list':
                 if (searchCriteria) {
                    return (
                        <HotelListPage
                            criteria={searchCriteria}
                            rooms={searchResults}
                            onSelectRoom={handleSelectRoom}
                             onNavigateHome={() => handleNavigate('home')}
                        />
                    );
                }
                handleNavigate('home');
                return <HomePage onSearch={handleSearch} />;
            case 'home':
            default:
                 return <HomePage onSearch={handleSearch} />;
        }
    }, [clientView, selectedRoom, searchCriteria, searchResults, handleSearch, handleSelectRoom, handleNavigate, handleBookingConfirmed]);
    
    const renderAdminContent = useMemo(() => {
        switch(adminView) {
            case 'bookings':
                return <AdminBookingsPage />;
            case 'users':
                return <AdminUsersPage />;
            case 'settings':
                return <AdminSettingsPage />;
            case 'dashboard':
            default:
                return <AdminDashboardPage activities={activities} />;
        }
    }, [adminView, activities]);

    if (appSection === 'admin' && userRole === 'admin') {
        return (
            <AdminLayout
                onNavigate={handleAdminNavigate}
                activeView={adminView}
                onLogout={handleLogout}
                onSwitchToClient={handleSwitchToClient}
            >
                {renderAdminContent}
            </AdminLayout>
        );
    }

    return (
        <ClientLayout
            onNavigate={handleNavigate}
            userRole={userRole}
            userName={userName}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onSwitchToAdmin={handleSwitchToAdmin}
            error={null} // Errors from AI search are no longer relevant
            isBookingSidebarOpen={isBookingSidebarOpen}
            onToggleBookingSidebar={handleToggleBookingSidebar}
            onSearch={handleSearch}
        >
            {renderClientContent}
        </ClientLayout>
    );
};

export default App;
