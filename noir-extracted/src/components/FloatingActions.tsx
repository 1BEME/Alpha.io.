import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Phone } from 'lucide-react';

const FloatingActions = () => {
    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
            <button 
                onClick={() => {
                    const event = new CustomEvent('toggleChat');
                    window.dispatchEvent(event);
                }}
                className="bg-brand-blue text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-600 transition-colors"
                aria-label="Open Chat"
            >
                <MessageSquare size={28} />
            </button>
        </div>
    );
}

export default FloatingActions;
