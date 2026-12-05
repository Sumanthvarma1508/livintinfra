import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingActions = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const actions = [
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            ),
            label: 'Chat',
            action: () => console.log('Chat clicked'),
            color: 'bg-green-500 hover:bg-green-600'
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            label: 'Call',
            action: () => window.open('tel:+918500603808'),
            color: 'bg-blue-500 hover:bg-blue-600'
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            ),
            label: 'Quote',
            link: '/quote',
            color: 'bg-purple-500 hover:bg-purple-600'
        }
    ];

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 ios-safe-area"
                >
                    {/* Action Buttons - Mobile Responsive */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                className="flex flex-col space-y-2 sm:space-y-3 mb-2 sm:mb-3"
                            >
                                {actions.map((action, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-center space-x-2 sm:space-x-3"
                                    >
                                        {/* Label - Hidden on small screens, shown on hover for larger screens */}
                                        <span className="hidden sm:block bg-white px-2 sm:px-3 py-1 rounded-lg shadow-lg text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">
                                            {action.label}
                                        </span>
                                        {action.link ? (
                                            <Link
                                                to={action.link}
                                                className={`w-11 h-11 sm:w-12 sm:h-12 ${action.color} text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 sm:hover:scale-110 touch-hover`}
                                                aria-label={action.label}
                                            >
                                                <div className="w-4 h-4 sm:w-5 sm:h-5">
                                                    {action.icon}
                                                </div>
                                            </Link>
                                        ) : (
                                            <button
                                                onClick={action.action}
                                                className={`w-11 h-11 sm:w-12 sm:h-12 ${action.color} text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 sm:hover:scale-110 touch-hover`}
                                                aria-label={action.label}
                                            >
                                                <div className="w-4 h-4 sm:w-5 sm:h-5">
                                                    {action.icon}
                                                </div>
                                            </button>
                                        )}
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Main FAB - Mobile Responsive */}
                    <div className="flex flex-col space-y-2 sm:space-y-3">
                        <motion.button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 sm:hover:scale-110 touch-hover"
                            whileHover={{ rotate: 180 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Toggle action menu"
                        >
                            <motion.div
                                animate={{ rotate: isExpanded ? 45 : 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </motion.div>
                        </motion.button>

                        {/* Scroll to Top - Mobile Responsive */}
                        <motion.button
                            onClick={scrollToTop}
                            className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-gray-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 sm:hover:scale-110 border border-gray-200 touch-hover"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label="Scroll to top"
                        >
                            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FloatingActions;