import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const allServices = [
    { to: '/infrastructure', label: 'Infrastructure', icon: '🏗️', desc: 'Civil & construction management' },
    { to: '/interior', label: 'Interior Design', icon: '🛋️', desc: 'Spaces & fit-out solutions' },
    { to: '/prefab', label: 'Prefab Construction', icon: '🏠', desc: 'Modular & fast builds' },
    { to: '/food-kiosks', label: 'Food Kiosks', icon: '🍔', desc: 'Kiosks, trucks & café fit-outs' },
    { to: '/dome-homes', label: 'Dome Homes', icon: '⛺', desc: 'Geodesic domes & glamping' },
    { to: '/furniture', label: 'Custom Furniture', icon: '🪑', desc: 'Bespoke handcrafted pieces' },
];

const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Services', dropdown: true },
    { label: 'Our Process', to: '/our-process' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const dropdownRef = useRef(null);

    const isHome = location.pathname === '/';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
        setServicesOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setServicesOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    // Always pure black navbar
    const navBg = 'bg-black border-b border-white border-opacity-10';
    const textColor = 'text-white';
    const hoverColor = 'hover:text-red-400';
    const logoTextColor = 'text-white';

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${navBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center flex-shrink-0">
                        <span className={`font-black text-base sm:text-lg tracking-tight ${logoTextColor}`}>
                            LIVINT<span className="text-red-500">INFRA</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav ref={dropdownRef} className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => {
                            if (link.dropdown) {
                                return (
                                    <div key="services" className="relative">
                                        <button
                                            onClick={() => setServicesOpen(!servicesOpen)}
                                            className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${textColor} ${hoverColor}`}
                                        >
                                            {link.label}
                                            <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                                                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        {/* Mega dropdown */}
                                        <AnimatePresence>
                                            {servicesOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 8 }}
                                                    transition={{ duration: 0.15 }}
                                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-neutral-950 border border-white border-opacity-10 shadow-2xl z-50"
                                                >
                                                    {/* Top amber bar */}
                                                    <div className="h-0.5 w-full bg-red-600" />
                                                    <div className="p-4">
                                                        <p className="text-red-400 text-[10px] font-bold tracking-widest uppercase mb-3 px-2">Our Services</p>
                                                        <div className="grid grid-cols-2 gap-1">
                                                            {allServices.map((service) => (
                                                                <Link
                                                                    key={service.to}
                                                                    to={service.to}
                                                                    onClick={() => setServicesOpen(false)}
                                                                    className="flex items-start gap-3 px-3 py-3 hover:bg-white hover:bg-opacity-5 transition-colors group"
                                                                >
                                                                    <span className="text-xl flex-shrink-0 mt-0.5">{service.icon}</span>
                                                                    <div>
                                                                        <div className="text-white text-sm font-semibold group-hover:text-red-400 transition-colors">{service.label}</div>
                                                                        <div className="text-gray-500 text-xs mt-0.5">{service.desc}</div>
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                        <div className="mt-3 pt-3 border-t border-white border-opacity-10 px-2">
                                                            <Link
                                                                to="/consultation"
                                                                onClick={() => setServicesOpen(false)}
                                                                className="inline-flex items-center gap-2 text-red-400 text-xs font-bold tracking-widest uppercase hover:text-white transition-colors"
                                                            >
                                                                GET FREE CONSULTATION →
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className={`px-4 py-2 text-sm font-medium transition-colors ${textColor} ${hoverColor}`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Right CTA */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link
                            to="/consultation"
                            className="px-5 py-2.5 bg-red-600 text-white text-xs font-black tracking-wide hover:bg-red-500 transition-colors whitespace-nowrap"
                        >
                            FREE CONSULTATION
                        </Link>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        className={`lg:hidden p-2 transition-colors ${textColor}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                    >
                        <div className="w-5 h-4 flex flex-col justify-between">
                            <span className={`block h-0.5 bg-white rounded transition-all duration-300 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                            <span className={`block h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-0.5 bg-white rounded transition-all duration-300 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden bg-neutral-950 border-t border-white border-opacity-10 overflow-hidden"
                    >
                        <div className="px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto">

                            {/* Nav links */}
                            {navLinks.map((link) => {
                                if (link.dropdown) {
                                    return (
                                        <div key="services-mobile">
                                            <button
                                                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                                className="w-full flex items-center justify-between px-3 py-3 text-white text-sm font-medium hover:text-red-400 transition-colors"
                                            >
                                                Services
                                                <svg className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                            <AnimatePresence>
                                                {mobileServicesOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="pl-4 pb-2 space-y-1">
                                                            {allServices.map((service) => (
                                                                <Link
                                                                    key={service.to}
                                                                    to={service.to}
                                                                    className="flex items-center gap-3 px-3 py-2.5 text-gray-300 hover:text-red-400 transition-colors"
                                                                >
                                                                    <span className="text-base">{service.icon}</span>
                                                                    <span className="text-sm font-medium">{service.label}</span>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                }
                                return (
                                    <Link
                                        key={link.label}
                                        to={link.to}
                                        className="block px-3 py-3 text-white text-sm font-medium hover:text-red-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}

                            {/* Mobile CTA */}
                            <div className="pt-4 border-t border-white border-opacity-10 space-y-2">
                                <Link
                                    to="/consultation"
                                    className="block px-5 py-3 bg-red-600 text-white text-sm font-black tracking-wide text-center hover:bg-red-500 transition-colors"
                                >
                                    FREE CONSULTATION
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
