import React from 'react';
import type { AdminView } from '../../App';
import { BuildingIcon, ChartBarIcon, BriefcaseIcon, UsersIcon, Cog6ToothIcon, LogoutIcon } from '../icons';

interface AdminSidebarProps {
    onNavigate: (view: AdminView) => void;
    activeView: AdminView;
    onLogout: () => void;
    onSwitchToClient: () => void;
}

interface NavLinkProps {
    icon: React.ReactNode;
    label: string;
    view: AdminView;
    activeView: AdminView;
    onClick: (view: AdminView) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, view, activeView, onClick }) => (
    <button
        onClick={() => onClick(view)}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
            activeView === view
                ? 'bg-primary text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
        }`}
    >
        {icon}
        <span className="font-medium">{label}</span>
    </button>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ onNavigate, activeView, onLogout, onSwitchToClient }) => {
    
    const navItems: { icon: React.ReactNode, label: string, view: AdminView }[] = [
        { icon: <ChartBarIcon className="w-6 h-6" />, label: "Dashboard", view: 'dashboard' },
        { icon: <BriefcaseIcon className="w-6 h-6" />, label: "Bookings", view: 'bookings' },
        { icon: <UsersIcon className="w-6 h-6" />, label: "Users", view: 'users' },
        { icon: <Cog6ToothIcon className="w-6 h-6" />, label: "Settings", view: 'settings' },
    ];
    
    return (
        <div className="w-64 bg-gray-800 text-white flex flex-col h-screen p-4">
            <button 
                onClick={onSwitchToClient} 
                className="flex items-center gap-2 px-4 mb-8 text-left transition-opacity hover:opacity-80"
                aria-label="Back to client site"
            >
                <BuildingIcon className="w-8 h-8 text-primary" />
                <h1 className="text-lg font-semibold">Admin Panel</h1>
            </button>

            <nav className="flex-1 space-y-2">
                {navItems.map(item => (
                    <NavLink
                        key={item.view}
                        icon={item.icon}
                        label={item.label}
                        view={item.view}
                        activeView={activeView}
                        onClick={onNavigate}
                    />
                ))}
            </nav>
            
            <div className="mt-auto">
                <div className="border-t border-gray-700 my-4"></div>
                <div className="flex items-center justify-between px-2">
                    <div>
                        <p className="font-semibold text-sm">Administrator</p>
                        <p className="text-xs text-gray-400">Online</p>
                    </div>
                     <button onClick={onLogout} title="Sign Out" className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white">
                         <LogoutIcon className="w-6 h-6" />
                     </button>
                </div>
            </div>
        </div>
    );
};

export default AdminSidebar;