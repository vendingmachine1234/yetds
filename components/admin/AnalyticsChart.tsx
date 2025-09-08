import React, { useMemo } from 'react';
import type { Activity } from '../../types';

interface AnalyticsChartProps {
    activities: Activity[];
}

interface ChartData {
    label: string;
    bookings: number;
    signups: number;
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ activities }) => {
    const chartData = useMemo<ChartData[]>(() => {
        const data: ChartData[] = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            data.push({
                label: date.toLocaleDateString('en-US', { weekday: 'short' }),
                bookings: 0,
                signups: 0,
            });
        }

        activities.forEach(activity => {
            const activityDate = new Date(activity.timestamp);
            activityDate.setHours(0, 0, 0, 0);
            
            const diffDays = Math.floor((today.getTime() - activityDate.getTime()) / (1000 * 60 * 60 * 24));

            if (diffDays >= 0 && diffDays < 7) {
                const index = 6 - diffDays;
                if (activity.type === 'booking') {
                    data[index].bookings += 1;
                } else if (activity.type === 'signup') {
                    data[index].signups += 1;
                }
            }
        });

        return data;
    }, [activities]);

    const maxValue = useMemo(() => {
        const max = Math.max(...chartData.map(d => Math.max(d.bookings, d.signups)));
        return Math.max(5, Math.ceil(max / 5) * 5); // Round up to nearest 5, with a minimum of 5
    }, [chartData]);
    
    const yAxisLabels = useMemo(() => {
        return [0, maxValue * 0.25, maxValue * 0.5, maxValue * 0.75, maxValue].map(Math.round);
    }, [maxValue]);

    return (
        <div className="h-80 w-full p-4 relative">
            <svg width="100%" height="100%" aria-label="Activity chart for the last 7 days">
                <g className="grid-lines">
                    {yAxisLabels.map((val, i) => (
                        <line
                            key={`grid-${i}`}
                            x1="30"
                            y1={`${100 - (val / maxValue * 100)}%`}
                            x2="100%"
                            y2={`${100 - (val / maxValue * 100)}%`}
                            stroke="#E5E7EB"
                            strokeWidth="1"
                            strokeDasharray={i === 4 ? '0' : '2,2'}
                        />
                    ))}
                </g>

                <g className="y-axis-labels">
                    {yAxisLabels.map((val, i) => (
                        <text
                            key={`label-y-${i}`}
                            x="25"
                            y={`${100 - (val / maxValue * 100)}%`}
                            dy="0.3em"
                            textAnchor="end"
                            fontSize="12"
                            fill="#6B7280"
                        >
                            {val}
                        </text>
                    ))}
                </g>
                
                <g className="bars" transform="translate(40, 0)">
                    {chartData.map((data, index) => {
                        const x = `${(index / chartData.length) * 100 + 4}%`;
                        const barWidth = `${(1 / chartData.length) * 100 / 2}%`;
                        const bookingHeight = (data.bookings / maxValue) * 100;
                        const signupHeight = (data.signups / maxValue) * 100;

                        return (
                            <g key={data.label}>
                                <rect
                                    x={x}
                                    y={`${100 - bookingHeight}%`}
                                    width={barWidth}
                                    height={`${bookingHeight}%`}
                                    fill="#8D6E63"
                                    rx="2"
                                >
                                  <title>Bookings on {data.label}: {data.bookings}</title>
                                </rect>
                                <rect
                                    x={`calc(${x} + ${barWidth})`}
                                    y={`${100 - signupHeight}%`}
                                    width={barWidth}
                                    height={`${signupHeight}%`}
                                    fill="#BCAAA4"
                                    rx="2"
                                >
                                  <title>Sign-ups on {data.label}: {data.signups}</title>
                                </rect>
                                <text
                                    x={`calc(${x} + ${barWidth})`}
                                    y="100%"
                                    dy="-5"
                                    textAnchor="middle"
                                    fontSize="12"
                                    fill="#6B7280"
                                >
                                    {data.label}
                                </text>
                            </g>
                        );
                    })}
                </g>
            </svg>
            <div className="absolute top-0 right-4 flex items-center space-x-4 text-sm">
                 <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-primary"></div>
                    <span>Bookings</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-secondary"></div>
                    <span>Sign-ups</span>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsChart;