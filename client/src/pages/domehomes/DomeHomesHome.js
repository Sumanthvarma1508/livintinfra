import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Geodesic Dome Homes',
        description: 'Stunning geodesic dome homes that blend modern living with nature.',
        features: ['Custom Diameter 6m–30m', 'Full Interior Fit-Out', 'Insulation & Climate Control', 'Structural Engineering'],
        details: 'Our geodesic dome homes are architectural masterpieces that offer a unique living experience. Available in diameters from 6m to 30m, fully insulated, and fitted out to the highest standards.',
        benefits: ['Unique living experience', 'Energy efficient', 'Structurally superior', 'Fully customizable'],
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
    },
    {
        title: 'Glamping Dome Resorts',
        description: 'Luxury glamping dome clusters for resorts, retreats, and eco-tourism.',
        features: ['Resort-Grade Interiors', 'Cluster Planning', 'Utility Integration', 'Landscape Integration'],
        details: 'We design and build complete glamping dome resorts for hospitality businesses. From individual luxury domes to full resort clusters, we handle everything from planning to handover.',
        benefits: ['Premium guest experience', 'High ROI potential', 'Eco-friendly', 'Scalable design'],
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600',
    },
    {
        title: 'Dome Event Spaces',
        description: 'Spectacular dome structures for events, exhibitions, and pop-up experiences.',
        features: ['Temporary & Permanent', 'Custom Branding', 'AV Integration', 'Climate Control'],
        details: 'Our dome event spaces create unforgettable experiences. Whether temporary or permanent, we build dome structures that transform any event into something extraordinary.',
        benefits: ['Memorable experiences', 'Versatile use', 'Brand impact', 'All-weather capable'],
        image: 'https://images.unsplash.com/photo-1478827387698-1527781a4887?w=600',
    },
    {
        title: 'Eco Dome Retreats',
        description: 'Sustainable eco-dome retreats designed for wellness and nature immersion.',
        features: ['Solar Power Integration', 'Rainwater Harvesting', 'Natural Materials', 'Off-Grid Capable'],
        details: 'Our eco dome retreats are designed for minimal environmental impact and maximum connection with nature. Solar power, rainwater harvesting, and natural materials create a truly sustainable retreat.',
        benefits: ['Minimal footprint', 'Off-grid capable', 'Nature immersion', 'Wellness-focused'],
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
    },
    {
        title: 'Dome Yoga Studios',
        description: 'Serene dome yoga and wellness studios that connect practitioners with nature.',
        features: ['Acoustic Design', 'Natural Lighting', 'Ventilation Systems', 'Meditation Spaces'],
        details: 'Our dome yoga studios create the perfect environment for practice and meditation. The geodesic structure provides excellent acoustics, natural light, and a connection to the outdoors.',
        benefits: ['Perfect acoustics', 'Natural ambiance', 'Unique selling point', 'Year-round use'],
        image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600',
    },
    {
        title: 'Dome Design Consultation',
        description: 'Expert consultation to help you plan your perfect dome structure.',
        features: ['Site Assessment', 'Size & Type Selection', 'Budget Planning', 'Permit Guidance'],
        details: 'Not sure which dome solution is right for you? Our experts will assess your site, help you choose the right size and type, and create a detailed plan for your dome project.',
        benefits: ['Expert guidance', 'Informed decisions', 'Risk reduction', 'Clear roadmap'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    },
];

const stats = [
    { value: 20, suffix: '+', label: 'Domes Built' },
    { value: 6, suffix: 'm–30m', label: 'Size Range' },
    { value: 5, suffix: '★', label: 'Client Rating' },
    { value: 100, suffix: '%', label: 'Custom Built' },
];

const steps = [
    { num: '01', title: 'Site Consultation', desc: 'We assess your site, understand your vision, and recommend the ideal dome solution.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Design & Engineering', desc: 'Our engineers design your dome structure with precision for your specific site and climate.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '03', title: 'Foundation Work', desc: 'We prepare the site and lay the foundation for your dome structure.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600' },
    { num: '04', title: 'Frame Assembly', desc: 'The geodesic frame is assembled with precision, creating the iconic dome structure.', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600' },
    { num: '05', title: 'Interior Fit-Out', desc: 'The interior is fitted out to your specifications, from basic to luxury finishes.', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600' },
    { num: '06', title: 'Handover', desc: 'Final inspection, walkthrough, and handover of your completed dome structure.', img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600' },
];

const testimonials = [
    { name: 'Meera Nair', role: 'Resort Owner', text: 'The dome homes at our glamping resort are breathtaking. Guests love them and bookings have tripled since installation. Best investment we ever made.', avatar: 'MN' },
    { name: 'Arjun Krishnan', role: 'Homeowner', text: 'Living in our geodesic dome home is an experience unlike any other. The connection to nature, the light, the space — it is truly extraordinary.', avatar: 'AK' },
    { name: 'Divya Sharma', role: 'Yoga Studio Owner', text: 'Our dome yoga studio is the most unique space in the city. Students travel from across Hyderabad just to practice here. The acoustics are perfect.', avatar: 'DS' },
    { name: 'Rajan Patel', role: 'Event Organizer', text: 'The dome event space they built for our festival was the talk of the town. Incredible structure, delivered on time, and the team was fantastic throughout.', avatar: 'RP' },
];

const faqs = [
    { q: 'How long does it take to build a geodesic dome?', a: 'A standard geodesic dome home takes 4–8 weeks to build depending on size and complexity. Glamping resort clusters are planned on a per-project basis.' },
    { q: 'Are dome homes suitable for the Indian climate?', a: 'Yes. Our domes are engineered for Indian climate conditions with proper insulation, ventilation, and climate control systems. They perform excellently in both hot and cool climates.' },
    { q: 'What sizes are available?', a: 'We build domes from 6m to 30m in diameter. The right size depends on your intended use — from intimate retreats to large event spaces.' },
    { q: 'Can dome homes be connected to utilities?', a: 'Absolutely. All our dome homes can be connected to standard utilities including electricity, water, and sewage. We also offer off-grid solar and rainwater solutions.' },
    { q: 'Are geodesic domes structurally strong?', a: 'Geodesic domes are among the strongest structures per unit of material. The triangulated frame distributes stress evenly, making them highly resistant to wind, rain, and seismic activity.' },
];

function AnimatedCounter({ value, suffix }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const motionVal = useMotionValue(0);
    const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
    const [display, setDisplay] = useState(0);
    useEffect(() => { if (inView) motionVal.set(value); }, [inView, motionVal, value]);
    useEffect(() => spring.on('change', (v) => setDisplay(Math.round(v))), [spring]);
    return <span ref={ref}>{display}{suffix}</span>;
}

function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border-b border-white border-opacity-10">
            <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left gap-4">
                <span className="text-white font-medium text-base sm:text-lg">{q}</span>
                <span className="text-red-400 text-xl flex-shrink-0">{open ? '−' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="pb-5 text-gray-400 text-sm sm:text-base leading-relaxed">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const DomeHomesHome = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Geodesic Dome Homes & Glamping Resorts | LIVINTINFRA Mumbai"
                description="Unique geodesic dome structures for living, glamping resorts, and event spaces in Mumbai. Dome homes, eco retreats, yoga studios, and dome event spaces."
                keywords="geodesic dome homes, glamping domes, dome resorts, eco dome retreats, dome yoga studios, dome event spaces, Mumbai"
                url="/dome-homes"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-purple-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-purple-500 border-opacity-60 text-purple-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
                                Geodesic Dome Structures
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Live Under
                                <span className="block text-red-400">the Stars</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Unique geodesic dome structures for living, glamping resorts, and event spaces. Where architecture meets nature.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/dome-homes/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/dome-homes/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
                                    VIEW PROJECTS
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* STATS */}
                <section className="bg-red-600 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((stat, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                                    <div className="text-4xl sm:text-5xl font-black text-black leading-none mb-1">
                                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-black text-sm font-semibold tracking-wide uppercase opacity-70">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Build</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Dome<br />Solutions</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-purple-400 bg-black bg-opacity-60 px-3 py-1">Dome Homes</span>
                                            </div>
                                        </div>
                                        <div className="p-6 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-400 transition-colors">{service.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {service.features.slice(0, 3).map((f) => (
                                                    <span key={f} className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5">{f}</span>
                                                ))}
                                            </div>
                                            <span className="text-red-400 text-xs font-bold tracking-widest uppercase">LEARN MORE →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROCESS */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">How We Work</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our 6-Step<br />Build Process</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {steps.map((step, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="group relative overflow-hidden">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={step.img} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                                        <div className="absolute inset-0 bg-black bg-opacity-50" />
                                        <span className="absolute top-4 left-4 text-5xl font-black text-white opacity-20 leading-none select-none">{step.num}</span>
                                    </div>
                                    <div className="p-5 bg-neutral-900 border border-white border-opacity-5">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-red-400 text-xs font-bold tracking-widest">{step.num}</span>
                                            <h3 className="text-white font-bold text-base">{step.title}</h3>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS */}
                <section className="py-24 bg-black overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Client Stories</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">What Our Clients Say</h2>
                        </motion.div>
                        <div className="relative max-w-3xl mx-auto">
                            <AnimatePresence mode="wait">
                                <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} className="text-center">
                                    <div className="text-red-400 text-5xl font-black leading-none mb-6">"</div>
                                    <p className="text-white text-xl sm:text-2xl font-light leading-relaxed mb-8">{testimonials[activeTestimonial].text}</p>
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="w-12 h-12 bg-red-600 flex items-center justify-center text-white font-black text-sm">{testimonials[activeTestimonial].avatar}</div>
                                        <div className="text-left">
                                            <div className="text-white font-bold">{testimonials[activeTestimonial].name}</div>
                                            <div className="text-gray-400 text-sm">{testimonials[activeTestimonial].role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                            <div className="flex justify-center gap-2 mt-10">
                                {testimonials.map((_, i) => (
                                    <button key={i} onClick={() => setActiveTestimonial(i)} className={`transition-all duration-300 rounded-full ${i === activeTestimonial ? 'w-8 h-2 bg-red-600' : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'}`} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Frequently Asked</h2>
                        </motion.div>
                        <div>{faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}</div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Live<br />Under the Stars?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let us design your perfect dome structure.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/dome-homes/contact" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/dome-homes/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW OUR PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Dome Homes Division.</span>
                        <div className="flex gap-6">
                            <Link to="/dome-homes/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/dome-homes/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/dome-homes/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
                        </div>
                    </div>
                </div>

            </div>

            {/* SERVICE MODAL */}
            <AnimatePresence>
                {selectedService && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setSelectedService(null)}>
                        <motion.div initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 30 }} className="bg-neutral-900 border border-white border-opacity-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                            <div className="relative h-48 sm:h-56 overflow-hidden">
                                <img src={selectedService.image} alt={selectedService.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 bg-black bg-opacity-60 p-2 text-white hover:text-red-400 transition-colors">✕</button>
                                <h2 className="absolute bottom-4 left-6 text-xl font-black text-white">{selectedService.title}</h2>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selectedService.details}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Offer</h4>
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-purple-400">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/dome-homes/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/dome-homes/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default DomeHomesHome;
