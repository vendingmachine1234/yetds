import React from 'react';
import { UsersIcon } from '../../components/icons';

const AdminUsersPage: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Users</h1>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="flex justify-center mb-4">
                    <UsersIcon className="w-16 h-16 text-gray-300" />
                </div>
                <h2 className="text-xl font-semibold text-gray-700">User Management Coming Soon</h2>
                <p className="text-gray-500 mt-2">This area will allow you to manage user accounts, roles, and permissions.</p>
            </div>
        </div>
    );
};

export default AdminUsersPage;
