import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '2+', label: 'Years Experience' },
    { value: '6', label: 'Service Verticals' },
];

const Hero = () => {
    return (
        <section className="bg-white pt-16 sm:pt-20 pb-0 overflow-hidden">
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-teal-500 via-blue-600 to-teal-400"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero content */}
                <div className="py-16 sm:py-20 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left: Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-xs font-semibold mb-6">
                            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></span>
                            Available for new projects
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Transform Your Space
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-600">
                                Into Something Extraordinary
                            </span>
                        </h1>

                        <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
                            Premium interior design that blends functionality with elegance. From concept to completion — we build spaces that inspire.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Link to="/consultation"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold text-sm transition-all shadow-sm hover:shadow-md">
                                Start Your Project
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                            <Link to="/gallery"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 hover:border-teal-500 text-gray-700 hover:text-teal-600 rounded-lg font-semibold text-sm transition-all">
                                View Gallery
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right: Visual card grid (no photos) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {[
                            { icon: '🛋️', title: 'Interior Design', desc: 'Modular kitchens, bedrooms & living spaces', color: 'bg-teal-50 border-teal-100' },
                            { icon: '🏗️', title: 'Infrastructure', desc: 'Civil engineering & construction management', color: 'bg-blue-50 border-blue-100' },
                            { icon: '🏠', title: 'Prefab Homes', desc: 'Factory-built modular structures', color: 'bg-green-50 border-green-100' },
                            { icon: '🪑', title: 'Custom Furniture', desc: 'Bespoke pieces crafted to order', color: 'bg-amber-50 border-amber-100' },
                        ].map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                className={`p-5 rounded-xl border ${card.color} hover:shadow-md transition-shadow`}
                            >
                                <div className="text-2xl mb-3">{card.icon}</div>
                                <h3 className="font-bold text-gray-900 text-sm mb-1">{card.title}</h3>
                                <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="border-t border-gray-100 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6"
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-teal-600 mb-1">{stat.value}</div>
                            <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
