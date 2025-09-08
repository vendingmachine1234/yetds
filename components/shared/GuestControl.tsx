import React from 'react';
import { PlusIcon, MinusIcon } from '../icons';

interface GuestControlProps {
    label: string;
    value: number;
    onDecrement: () => void;
    onIncrement: () => void;
    min?: number;
    incrementDisabled?: boolean;
}

const GuestControl: React.FC<GuestControlProps> = ({ label, value, onDecrement, onIncrement, min = 0, incrementDisabled = false }) => (
    <div className="flex justify-between items-center">
        <span className="text-gray-700">{label}</span>
        <div className="flex items-center gap-2 flex-shrink-0">
            <button 
                type="button" 
                disabled={value <= min} 
                onClick={onDecrement} 
                className="w-8 h-8 flex items-center justify-center border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label={`Decrease ${label}`}
            >
                <MinusIcon className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-medium text-gray-800 tabular-nums">{value}</span>
            <button 
                type="button"
                disabled={incrementDisabled}
                onClick={onIncrement} 
                className="w-8 h-8 flex items-center justify-center border rounded-full text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label={`Increase ${label}`}
            >
                <PlusIcon className="w-4 h-4" />
            </button>
        </div>
    </div>
);

export default GuestControl;