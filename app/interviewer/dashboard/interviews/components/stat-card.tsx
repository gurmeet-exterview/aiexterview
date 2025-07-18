import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: number;
    icon: LucideIcon;
    iconColor: string;
    bgColor: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, iconColor, bgColor }) => {
    return (
        <Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-0 shadow-sm">
            <CardContent className="p-3">
                <div className="flex items-center justify-between">
                    <div className="space-y-4 w-full">
                        <div className='flex justify-between min-w-full items-center'>
                            <p className={`px-3 py-1 rounded-[30px] ${bgColor} text-xs font-medium text-gray-600 tracking-wide`}>{title}</p>
                            <Icon className={`h-4 w-4 ${iconColor}`} />
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{value}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default StatsCard;