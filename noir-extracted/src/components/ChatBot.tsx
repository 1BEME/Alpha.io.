import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
        { role: 'bot', text: 'Hi! I am Alpha Plumbing Assistant. How can I help you today? I can assist with emergency repairs, geyser issues, or booking a quote.' }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const handleToggle = () => setIsOpen(prev => !prev);
        window.addEventListener('toggleChat', handleToggle);
        return () => window.removeEventListener('toggleChat', handleToggle);
    }, []);

    const handleSend = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: userMessage,
                config: {
                    systemInstruction: "You are the AI Assistant for Alpha Plumbing, a professional plumbing company in Johannesburg and Pretoria, South Africa. " +
                    "Your goal is to help customers with their plumbing inquiries and guide them towards booking a service or requesting a quote. " +
                    "You provide helpful, concise, and professional advice. " +
                    "Alpha Plumbing services include: Emergency Repairs, Blocked Drains, Geyser Repairs/Installation, Leak Detection, Solar Geysers, and Sewer Repairs. " +
                    "They are available 24/7. PIRB Certified and IOPSA Registered. " +
                    "If the user wants a quote or has an emergency, suggest they click 'Request a Quote' or fill out the contact form. " +
                    "Do not mention WhatsApp anymore. Be friendly and efficient."
                }
            });

            const botResponse = response.text || "I'm sorry, I encountered an error. Please try again or contact us via our form.";
            setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
        } catch (error) {
            console.error("Chat Error:", error);
            setMessages(prev => [...prev, { role: 'bot', text: "Service temporarily unavailable. Please use our contact form for immediate assistance." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 100, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 100, scale: 0.9 }}
                    className="fixed bottom-24 right-6 z-[101] w-[350px] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
                >
                    {/* Header */}
                    <div className="bg-brand-blue p-4 text-white flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-2 rounded-lg">
                                <Bot size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold">Alpha Pro AI</h3>
                                <p className="text-xs text-blue-100 italic">Plumbing Assistant</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                    <div className={`p-2 rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 ${m.role === 'user' ? 'bg-blue-100 text-brand-blue' : 'bg-gray-200 text-gray-600'}`}>
                                        {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                                    </div>
                                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-brand-blue text-white rounded-tr-none' : 'bg-white border border-gray-100 text-zinc-700 shadow-sm rounded-tl-none'}`}>
                                        {m.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="flex gap-2 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm rounded-tl-none italic text-sm text-zinc-400">
                                    <Loader2 size={16} className="animate-spin" />
                                    AI is thinking...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask about leak detection, geysers..."
                            className="flex-grow px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all text-sm"
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-brand-blue text-white p-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ChatBot;
