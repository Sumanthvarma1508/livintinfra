import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const projects = [
    {
        id: 1,
        title: 'Hilltop Geodesic Retreat',
        category: 'Dome Home',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        description: 'A 7m geodesic dome home perched on a hilltop with panoramic views.',
        details: 'A stunning 7-meter geodesic dome home built on a hilltop property. Features a full interior with bedroom, living area, kitchenette, and a large skylight for stargazing. The client uses it as a weekend retreat and holiday rental.',
        duration: '20 Days',
        value: '₹18 Lakhs',
        location: 'Araku Valley',
        client: 'Private Owner',
        features: ['7m Diameter', 'Full Interior', 'Skylight', 'Panoramic Views', 'Off-grid Ready'],
    },
    {
        id: 2,
        title: 'Glamping Resort — 8 Domes',
        category: 'Glamping Resort',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        description: '8-dome luxury glamping resort with private decks and forest views.',
        details: 'An 8-dome glamping resort built for a luxury eco-tourism operator. Each 6m dome features premium furnishing, private deck, ensuite bathroom pod, and forest views. The resort achieved full occupancy within its first month.',
        duration: '45 Days',
        value: '₹1.2 Cr',
        location: 'Visakhapatnam',
        client: 'Eco Resort',
        features: ['8 Dome Units', 'Private Decks', 'Ensuite Bathrooms', 'Luxury Furnishing', 'Forest Views'],
    },
    {
        id: 3,
        title: 'Corporate Event Dome',
        category: 'Event Space',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
        description: '20m event dome for a corporate product launch with 200-guest capacity.',
        details: 'A 20-meter diameter event dome built for a major corporate product launch. Features full AV setup, climate control, custom lighting, and capacity for 200 guests. The dome was assembled in 15 days and delivered a spectacular event experience.',
        duration: '15 Days',
        value: '₹35 Lakhs',
        location: 'Hyderabad',
        client: 'Fortune 500 Company',
        features: ['20m Diameter', '200 Guest Capacity', 'AV System', 'Climate Control', 'Custom Lighting'],
    },
    {
        id: 4,
        title: 'Farm Stay Dome Cluster',
        category: 'Glamping Resort',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?w=800&q=80',
        description: '5-dome farm stay cluster with organic garden and outdoor kitchen.',
        details: 'A 5-dome farm stay experience built on an organic farm. Each dome overlooks the farm with a shared outdoor kitchen, bonfire area, and organic garden access. The cluster has become a popular agri-tourism destination.',
        duration: '30 Days',
        value: '₹65 Lakhs',
        location: 'Nalgonda',
        client: 'Farm Owner',
        features: ['5 Dome Units', 'Farm Views', 'Outdoor Kitchen', 'Bonfire Area', 'Organic Garden'],
    },
];

const DomeHomesProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Dome Home Projects | LIVINTINFRA"
                description="Explore our completed geodesic dome homes, glamping resorts, and event domes."
                keywords="dome home projects, geodesic dome, glamping resort, event dome"
                url="/dome-homes/projects"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Work</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Dome Home<br /><span className="text-red-500">Projects</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                From intimate dome retreats to large glamping resorts — see our completed dome projects.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* PROJECTS GRID */}
                <section className="py-20 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white bg-opacity-10">
                            {projects.map((project, i) => (
                                <motion.div key={project.id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                                    <div className="group relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelected(project)}>
                                        <div className="relative h-64 overflow-hidden">
                                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4 flex gap-2">
                                                <span className="text-xs font-bold tracking-widest uppercase text-white bg-red-600 px-3 py-1">{project.status}</span>
                                                <span className="text-xs font-bold tracking-widest uppercase text-gray-300 bg-black bg-opacity-70 px-3 py-1">{project.category}</span>
                                            </div>
                                        </div>
                                        <div className="p-6 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-500 transition-colors">{project.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>
                                            <div className="grid grid-cols-3 gap-3 mb-4">
                                                {[['Duration', project.duration], ['Value', project.value], ['Location', project.location]].map(([label, val]) => (
                                                    <div key={label} className="bg-neutral-900 p-2 text-center border border-white border-opacity-5">
                                                        <div className="text-gray-500 text-xs mb-0.5">{label}</div>
                                                        <div className="text-white text-xs font-bold">{val}</div>
                                                    </div>
                                                ))}
                                            </div>
                                            <span className="text-red-500 text-xs font-bold tracking-widest uppercase">VIEW DETAILS →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-neutral-950">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Start Your Project</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Build Your<br />Dream Dome</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and start your dome home or glamping resort journey today.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/dome-homes/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/dome-homes/services" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">OUR SERVICES</Link>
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
                                <div className="absolute bottom-4 left-6">
                                    <span className="text-xs font-bold tracking-widest uppercase text-white bg-red-600 px-3 py-1">{selected.status}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-2">{selected.category}</p>
                                <h2 className="text-2xl font-black text-white mb-4">{selected.title}</h2>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selected.details}</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                                    {[['Duration', selected.duration], ['Value', selected.value], ['Location', selected.location], ['Client', selected.client]].map(([label, val]) => (
                                        <div key={label} className="bg-black p-3 text-center border border-white border-opacity-10">
                                            <div className="text-gray-500 text-xs mb-1">{label}</div>
                                            <div className="text-white text-xs font-bold">{val}</div>
                                        </div>
                                    ))}
                                </div>
                                <h4 className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Key Features</h4>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {selected.features.map((f, i) => (
                                        <span key={i} className="text-xs text-gray-300 border border-gray-700 px-3 py-1">{f}</span>
                                    ))}
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/dome-homes/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET SIMILAR PROJECT</Link>
                                    <Link to="/dome-homes/services" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">OUR SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default DomeHomesProjects;
