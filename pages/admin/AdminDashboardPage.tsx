import React, { useMemo } from 'react';
import type { Activity } from '../../types';
import { ChartBarIcon, CurrencyDollarIcon, UsersIcon as UsersGroupIcon, BriefcaseIcon, UserPlusIcon } from '../../components/icons';
import AnalyticsChart from '../../components/admin/AnalyticsChart';

interface AdminDashboardPageProps {
    activities: Activity[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center gap-4">
        <div className="bg-primary/10 p-4 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ activities }) => {
    const { totalBookings, totalRevenue, newUsers } = useMemo(() => {
        const bookings = activities.filter(a => a.type === 'booking');
        const signups = activities.filter(a => a.type === 'signup');

        const revenue = bookings.reduce((sum, a) => sum + (a.amount || 0), 0);
        
        return {
            totalBookings: bookings.length,
            totalRevenue: revenue,
            newUsers: signups.length
        };
    }, [activities]);
    
    const formattedRevenue = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(totalRevenue);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600">Live overview of your hotel booking platform.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard 
                    title="Total Bookings" 
                    value={totalBookings.toString()} 
                    icon={<BriefcaseIcon className="w-8 h-8 text-primary" />} 
                />
                <StatCard 
                    title="Total Revenue" 
                    value={formattedRevenue} 
                    icon={<CurrencyDollarIcon className="w-8 h-8 text-primary" />} 
                />
                <StatCard 
                    title="Total Users" 
                    value={newUsers.toString()}
                    icon={<UsersGroupIcon className="w-8 h-8 text-primary" />} 
                />
            </div>

            <div className="mt-10 grid grid-cols-1 xl:grid-cols-5 gap-8">
                <div className="xl:col-span-3 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Last 7 Days Activity</h2>
                    <AnalyticsChart activities={activities} />
                </div>
                <div className="xl:col-span-2 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                    {activities.length > 0 ? (
                        <ul className="space-y-4 max-h-96 overflow-y-auto">
                            {activities.slice(0, 10).map(activity => (
                                <li key={activity.id} className="flex items-center gap-4 border-b pb-3 last:border-0 last:pb-0 pr-4">
                                    <div className="bg-gray-100 p-3 rounded-full flex-shrink-0">
                                        {activity.type === 'booking' ? <BriefcaseIcon className="w-5 h-5 text-primary" /> : <UserPlusIcon className="w-5 h-5 text-primary" />}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-gray-800 text-sm">{activity.description}</p>
                                        <p className="text-xs text-gray-500 mt-1">{activity.timestamp.toLocaleString()}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-8 h-full flex flex-col justify-center">
                            <p className="text-gray-500">No recent activity to display.</p>
                            <p className="text-sm text-gray-400 mt-2">New user sign-ups and hotel bookings will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;