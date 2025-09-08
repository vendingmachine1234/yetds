import React from 'react';
import AdminSidebar from '../components/admin/AdminSidebar';
import type { AdminView } from '../App';

interface AdminLayoutProps {
    children: React.ReactNode;
    onNavigate: (view: AdminView) => void;
    activeView: AdminView;
    onLogout: () => void;
    onSwitchToClient: () => void;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, onNavigate, activeView, onLogout, onSwitchToClient }) => {
    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            <AdminSidebar 
                onNavigate={onNavigate}
                activeView={activeView}
                onLogout={onLogout}
                onSwitchToClient={onSwitchToClient}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                    <div className="container mx-auto px-6 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
