import React from 'react';
import { Cog6ToothIcon } from '../../components/icons';

const AdminSettingsPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>
            
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                 <div className="flex justify-center mb-4">
                    <Cog6ToothIcon className="w-16 h-16 text-gray-300" />
                 </div>
                <h2 className="text-xl font-semibold text-gray-700">Platform Settings Coming Soon</h2>
                <p className="text-gray-500 mt-2">Configure application settings, integrations, and more in this section.</p>
            </div>
        </div>
    );
};

export default AdminSettingsPage;
