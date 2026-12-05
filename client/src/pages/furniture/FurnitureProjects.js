import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const projects = [
    {
        id: 1,
        title: 'Luxury Villa Living Room',
        category: 'Living Room',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
        description: 'Complete custom living room furniture set for a luxury villa.',
        details: 'A complete custom living room set including a 4-seater L-shaped sofa, coffee table, side tables, and entertainment unit — all in matching walnut veneer with premium upholstery. The client was delighted with the result.',
        duration: '21 Days',
        value: '₹8 Lakhs',
        location: 'Jubilee Hills',
        client: 'Private Villa',
        features: ['L-Shaped Sofa', 'Coffee Table', 'Entertainment Unit', 'Walnut Veneer', 'Premium Upholstery'],
    },
    {
        id: 2,
        title: 'Master Bedroom Suite',
        category: 'Bedroom',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
        description: 'Custom king bed, wardrobe, and dressing table for a master bedroom.',
        details: 'A complete master bedroom furniture set featuring a king-size platform bed with upholstered headboard, floor-to-ceiling wardrobe with mirror panels, and a custom dressing table. Every piece was crafted to the client\'s exact specifications.',
        duration: '18 Days',
        value: '₹6.5 Lakhs',
        location: 'Banjara Hills',
        client: 'Private Residence',
        features: ['King Platform Bed', 'Floor-to-Ceiling Wardrobe', 'Mirror Panels', 'Dressing Table', 'Bedside Tables'],
    },
    {
        id: 3,
        title: 'Corporate Office Fit-out',
        category: 'Office',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        description: 'Full office furniture fit-out for a 50-seat tech company.',
        details: 'Complete office furniture fit-out for a 50-seat tech company. Includes workstations, ergonomic chairs, conference table, reception counter, and executive cabin furniture. Delivered and installed within 30 days.',
        duration: '30 Days',
        value: '₹22 Lakhs',
        location: 'HITEC City',
        client: 'Tech Company',
        features: ['50 Workstations', 'Ergonomic Chairs', 'Conference Table', 'Reception Counter', 'Executive Cabin'],
    },
    {
        id: 4,
        title: 'Restaurant Furniture Set',
        category: 'Commercial',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80',
        description: 'Custom dining tables and chairs for a 60-cover fine dining restaurant.',
        details: 'Custom furniture for a 60-cover fine dining restaurant. Features solid teak dining tables, upholstered dining chairs, bar stools, and a custom host stand — all in a consistent design language that elevated the restaurant\'s ambience.',
        duration: '25 Days',
        value: '₹14 Lakhs',
        location: 'Gachibowli',
        client: 'Fine Dining Restaurant',
        features: ['60 Covers', 'Solid Teak Tables', 'Upholstered Chairs', 'Bar Stools', 'Host Stand'],
    },
];

const FurnitureProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Furniture Projects | LIVINTINFRA"
                description="Explore our custom furniture projects — living rooms, bedrooms, offices, and commercial spaces."
                keywords="custom furniture projects, living room furniture, bedroom furniture, office furniture"
                url="/furniture/projects"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Work</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Furniture<br /><span className="text-red-500">Projects</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Bespoke furniture crafted for homes, offices, and commercial spaces.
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Order Custom<br />Furniture</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let us design furniture that's uniquely yours.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/furniture/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/furniture/services" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">OUR SERVICES</Link>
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
                                    <Link to="/furniture/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET SIMILAR PROJECT</Link>
                                    <Link to="/furniture/services" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">OUR SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FurnitureProjects;
