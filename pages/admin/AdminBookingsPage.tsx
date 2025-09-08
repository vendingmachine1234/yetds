import React from 'react';
import { BriefcaseIcon } from '../../components/icons';

const AdminBookingsPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Bookings</h1>
            
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                 <div className="flex justify-center mb-4">
                    <BriefcaseIcon className="w-16 h-16 text-gray-300" />
                 </div>
                <h2 className="text-xl font-semibold text-gray-700">Bookings Management Coming Soon</h2>
                <p className="text-gray-500 mt-2">This section will contain tools to view, search, and manage all user bookings.</p>
            </div>
        </div>
    );
};

export default AdminBookingsPage;
