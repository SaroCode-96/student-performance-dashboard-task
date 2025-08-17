import React, { useEffect } from 'react';
import CheckIcon from './icons/CheckIcon';

interface ToastProps {
    message: string;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => {
            clearTimeout(timer);
        };
    }, [onClose]);

    return (
        <div className="fixed top-5 right-5 z-50 animate-toast">
            <div className="flex items-center bg-green-500 text-white py-3 px-5 rounded-lg shadow-xl">
                <CheckIcon className="h-6 w-6 mr-3" />
                <span className="font-semibold">{message}</span>
            </div>
        </div>
    );
};

export default Toast;