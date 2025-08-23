import React, { useState, useRef, useEffect } from 'react';
import { ChatIcon } from './icons/ChatIcon';

// Define the structure of a message
interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const API_ENDPOINT = '/api/chat'; // Standard endpoint for Vercel Serverless Functions

const ChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! I'm Iftekhar's AI assistant. How can I help you learn more about his skills and services today?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        const userMessage = inputValue.trim();
        if (!userMessage || isLoading) return;

        const newMessages: Message[] = [...messages, { sender: 'user', text: userMessage }];
        setMessages(newMessages);
        setInputValue('');
        setIsLoading(true);

        try {
            // Send message and full history to our secure backend proxy
            const response = await fetch(API_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ messages: newMessages }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'An unknown error occurred');
            }

            const data = await response.json();
            const aiMessage = data.reply;
            setMessages(prev => [...prev, { sender: 'ai', text: aiMessage }]);
        } catch (error) {
            console.error('Chat API error:', error);
            const errorMessage = (error instanceof Error) ? error.message : "I encountered an error. Please try asking in a different way.";
            setMessages(prev => [...prev, { sender: 'ai', text: errorMessage }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-4 sm:right-6 md:right-8 w-[calc(100%-2rem)] max-w-sm h-[70vh] max-h-[600px] bg-white dark:bg-slate-900 rounded-xl shadow-2xl shadow-sky-500/20 flex flex-col z-50 animate-slide-in-bottom">
                    {/* Header */}
                    <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
                        <h3 className="font-orbitron font-bold text-lg text-slate-800 dark:text-white">AI Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-slate-800 dark:hover:text-white" aria-label="Close chat">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-4 overflow-y-auto">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex mb-4 animate-fade-in ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-sky-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                             <div className="flex justify-start mb-4">
                                <div className="max-w-[80%] p-3 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                        <form onSubmit={handleSendMessage} className="flex gap-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask a question..."
                                className="flex-1 w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-800 dark:text-white"
                                disabled={isLoading}
                            />
                            <button type="submit" className="px-4 py-2 bg-sky-500 text-white rounded-lg font-bold hover:bg-sky-600 disabled:bg-sky-400 disabled:cursor-not-allowed" disabled={isLoading || !inputValue}>
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Chat Bubble */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-4 sm:right-6 md:right-8 z-50 w-16 h-16 bg-gradient-to-r from-cyan-500 to-sky-500 text-white rounded-full shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform duration-300 animate-pulse-glow"
                aria-label="Toggle chat widget"
            >
                <ChatIcon />
            </button>
        </>
    );
};

export default ChatWidget;