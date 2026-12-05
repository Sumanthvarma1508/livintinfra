import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Geodesic Dome Homes',
        description: 'Permanent geodesic dome residences engineered for strength, beauty, and energy efficiency.',
        features: ['Geodesic Engineering', 'Energy Efficient Design', '360° Panoramic Views', 'Custom Interiors'],
        details: 'Our geodesic dome homes are engineered masterpieces that combine structural excellence with breathtaking aesthetics. The triangulated geometry distributes stress evenly, making it one of the strongest architectural forms. Perfect for permanent residences, holiday retreats, and unique living experiences.',
        benefits: ['Exceptional structural strength', '40% less material than box homes', 'Natural light maximization', 'Unique living experience', 'Eco-friendly construction'],
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    },
    {
        title: 'Glamping Dome Resorts',
        description: 'Luxury glamping dome packages for resorts, farms, and eco-tourism destinations.',
        features: ['Luxury Furnishing', 'Climate Control', 'Private Deck', 'Stargazing Skylight'],
        details: 'Transform your land into a luxury glamping destination with our complete dome resort packages. Each dome is fully furnished with premium bedding, climate control, private deck, ensuite bathroom pod, and a stargazing skylight for an unforgettable 5-star outdoor experience.',
        benefits: ['High revenue per unit', 'Quick installation', 'Minimal land impact', 'Year-round operation', 'Premium guest experience'],
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    },
    {
        title: 'Dome Event Spaces',
        description: 'Large-span dome structures for weddings, exhibitions, corporate events, and pop-ups.',
        features: ['6m to 30m Diameter', 'Full Interior Fit-out', 'Lighting & AV Ready', 'Climate Controlled'],
        details: 'Our dome event spaces create truly unforgettable venues. Available in diameters from 6m to 30m, these structures can be fully customized with interior fit-outs, lighting, AV systems, and climate control for any type of event or exhibition.',
        benefits: ['Unique venue experience', 'Scalable sizes', 'Reusable structure', 'All-weather capability', 'Brand-forward design'],
        image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
    },
    {
        title: 'Eco Dome Retreats',
        description: 'Off-grid eco dome retreats with solar power, rainwater harvesting, and sustainable systems.',
        features: ['Solar Power Systems', 'Rainwater Harvesting', 'Composting Toilets', 'Natural Ventilation'],
        details: 'Our eco dome retreats are fully self-sufficient off-grid living solutions. Combining geodesic dome architecture with sustainable systems including solar power, rainwater harvesting, and natural ventilation, these retreats minimize environmental impact while maximizing comfort.',
        benefits: ['Zero grid dependency', 'Minimal environmental impact', 'Lower running costs', 'Sustainable lifestyle', 'Remote location capable'],
        image: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=800&q=80',
    },
    {
        title: 'Dome Yoga Studios',
        description: 'Dedicated dome structures for yoga studios, meditation spaces, and wellness centers.',
        features: ['Acoustic Optimization', 'Natural Lighting', 'Ventilation Design', 'Serene Aesthetics'],
        details: 'The dome\'s natural acoustic properties and circular form make it ideal for yoga and wellness spaces. Our dome studios are designed with acoustic optimization, natural lighting through skylights, and serene aesthetics that enhance the practice experience.',
        benefits: ['Natural acoustic properties', 'Inspiring circular space', 'Natural light & ventilation', 'Unique client experience', 'Versatile use cases'],
        image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80',
    },
    {
        title: 'Dome Design Consultation',
        description: 'Expert dome design consultation from concept to completion for any dome project.',
        features: ['3D Design Visualization', 'Site Assessment', 'Structural Engineering', 'Permit Assistance'],
        details: 'Our dome design consultation service guides you from initial concept to final installation. We provide detailed 3D visualizations, structural engineering, site assessments, and full permit assistance to ensure your dome project is perfectly planned and executed.',
        benefits: ['Clear project vision', 'Structural confidence', 'Regulatory compliance', 'Optimized design', 'Expert support throughout'],
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    },
];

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
                    <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="pb-5 text-gray-400 text-sm sm:text-base leading-relaxed">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const faqs = [
    { q: 'How long does it take to build a geodesic dome?', a: 'A standard residential dome takes 15–30 days to install on-site. Glamping resort packages with multiple domes typically take 30–60 days.' },
    { q: 'Are dome homes suitable for all climates?', a: 'Yes. Our domes are engineered for all climates — from tropical heat to cold mountain environments. We customize insulation, ventilation, and materials accordingly.' },
    { q: 'Can domes be relocated?', a: 'Many of our dome structures, particularly glamping and event domes, are designed to be disassembled and relocated. Permanent residential domes are fixed structures.' },
    { q: 'What sizes are available?', a: 'We build domes from 4m diameter (studio retreats) up to 30m diameter (large event spaces). Custom sizes are available for any requirement.' },
];

const DomeHomesServices = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Dome Home Services | Geodesic Domes, Glamping & Event Spaces | LIVINTINFRA"
                description="Complete dome home services: geodesic dome homes, glamping resorts, event domes, eco retreats, wellness studios, and design consultation."
                keywords="dome home services, geodesic dome, glamping resort, dome event space, eco dome, dome yoga studio, dome design"
                url="/dome-homes/services"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">What We Build</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Dome Home<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                From intimate dome homes to large glamping resorts — we build domes that inspire and endure.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section className="py-20 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelected(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Dome Homes</span>
                                            </div>
                                        </div>
                                        <div className="p-6 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-500 transition-colors">{service.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {service.features.slice(0, 3).map((f) => (
                                                    <span key={f} className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5">{f}</span>
                                                ))}
                                            </div>
                                            <span className="text-red-500 text-xs font-bold tracking-widest uppercase">LEARN MORE →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 bg-neutral-950">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 text-center">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white">Frequently Asked</h2>
                        </motion.div>
                        <div>{faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}</div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-black">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Build Your<br />Dream Dome</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and start your dome home or glamping resort journey today.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/dome-homes/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/dome-homes/projects" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {selected && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setSelected(null)}>
                        <motion.div initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 30 }} className="bg-neutral-900 border border-white border-opacity-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                            <div className="relative h-48 sm:h-56 overflow-hidden">
                                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 bg-black bg-opacity-60 p-2 text-white hover:text-red-400 transition-colors">✕</button>
                                <h2 className="absolute bottom-4 left-6 text-xl font-black text-white">{selected.title}</h2>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selected.details}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h4 className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">What We Offer</h4>
                                        <ul className="space-y-2">{selected.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-500">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selected.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-500">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/dome-homes/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/dome-homes/projects" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">ALL PROJECTS</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default DomeHomesServices;
