import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const projects = [
    {
        id: 1,
        title: 'Highway Expansion Project',
        category: 'Road Construction',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
        description: 'Major highway expansion covering 50km with modern infrastructure and smart traffic systems.',
        details: 'This comprehensive highway expansion project transformed regional connectivity with 50km of modern infrastructure. Features include smart traffic management systems, LED lighting, emergency response systems, and sustainable construction materials. The project improved traffic flow by 40% and reduced travel time significantly.',
        duration: '18 Months',
        value: '₹250 Crores',
        location: 'Mumbai–Pune Expressway',
        client: 'National Highways Authority',
        features: ['Smart Traffic Systems', 'LED Lighting', 'Emergency Response', 'Sustainable Materials', 'Noise Barriers'],
    },
    {
        id: 2,
        title: 'Bridge Development',
        category: 'Bridge Engineering',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1587850128867-c0952e3e1f6e?w=800&q=80',
        description: 'State-of-the-art cable-stayed bridge connecting two major city districts with pedestrian walkways.',
        details: 'A modern cable-stayed bridge connecting two major city districts. The structure features pedestrian walkways, cycling lanes, integrated lighting, and a design that has become a landmark for the city. Completed on schedule and within budget.',
        duration: '24 Months',
        value: '₹180 Crores',
        location: 'Hyderabad',
        client: 'Municipal Corporation',
        features: ['Cable-Stayed Design', 'Pedestrian Walkways', 'Cycling Lanes', 'Integrated Lighting', 'Seismic Resistant'],
    },
    {
        id: 3,
        title: 'Commercial Complex',
        category: 'Construction Management',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
        description: 'Large-scale commercial development with modern amenities and green building certification.',
        details: 'A large-scale commercial complex featuring retail, office, and hospitality spaces. The project achieved green building certification through sustainable construction practices, energy-efficient systems, and smart building technology.',
        duration: '30 Months',
        value: '₹420 Crores',
        location: 'Gachibowli, Hyderabad',
        client: 'Private Developer',
        features: ['Green Building Certified', 'Smart Building Tech', 'Retail & Office Spaces', 'Underground Parking', 'Solar Power'],
    },
    {
        id: 4,
        title: 'Metro Station',
        category: 'Underground Construction',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&q=80',
        description: 'Modern metro station with advanced safety systems, accessibility features, and integrated commercial spaces.',
        details: 'A fully underground metro station built to the highest safety and accessibility standards. Features include advanced fire suppression systems, full accessibility compliance, integrated retail spaces, and a modern passenger experience design.',
        duration: '28 Months',
        value: '₹150 Crores',
        location: 'Secunderabad',
        client: 'Metro Rail Corporation',
        features: ['Underground Construction', 'Fire Suppression', 'Full Accessibility', 'Retail Integration', 'Smart Ticketing'],
    },
];

const InfraProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Infrastructure Projects Portfolio | LIVINTINFRA"
                description="View LIVINTINFRA's portfolio of successful infrastructure projects: highway expansion, bridge development, commercial complexes, metro stations."
                keywords="infrastructure projects, construction portfolio, highway projects, bridge engineering, commercial construction, metro station, Hyderabad"
                url="/infrastructure/projects"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Work</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Infrastructure<br /><span className="text-red-500">Projects</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Real projects, real results. Explore our portfolio of completed infrastructure works across India.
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Ready to Build<br />Something Great?</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let our experts plan your infrastructure project.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/infrastructure/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/infrastructure/services" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">OUR SERVICES</Link>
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
                                <div className="absolute bottom-4 left-6 flex gap-2">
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
                                    <Link to="/infrastructure/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET SIMILAR PROJECT</Link>
                                    <Link to="/infrastructure/services" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">OUR SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default InfraProjects;
