import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const projects = [
    {
        id: 1,
        title: '3-Bedroom Modular Villa',
        category: 'Modular Home',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
        description: 'A fully modular 3-bedroom villa assembled in just 45 days.',
        details: 'This stunning 3-bedroom modular villa was factory-built and assembled on-site in just 45 days. Featuring open-plan living, energy-efficient insulation, and premium finishes throughout. The client moved in on schedule and under budget.',
        duration: '45 Days',
        value: '₹45 Lakhs',
        location: 'Hyderabad',
        client: 'Private Residential',
        features: ['3 Bedrooms', 'Open Plan Living', 'Energy Efficient', 'Premium Finishes', 'Smart Home Ready'],
    },
    {
        id: 2,
        title: 'Steel Frame Office Complex',
        category: 'Steel Frame',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
        description: 'A 3-storey steel frame office complex built in record time.',
        details: 'A modern 3-storey office complex using our steel frame prefab system. The entire structure was erected in 30 days with minimal disruption to the surrounding area. Features open office layouts, meeting rooms, and rooftop access.',
        duration: '30 Days',
        value: '₹1.2 Cr',
        location: 'Secunderabad',
        client: 'Tech Startup',
        features: ['3 Storeys', 'Open Office Layout', 'Meeting Rooms', 'Parking Structure', 'Rooftop Access'],
    },
    {
        id: 3,
        title: 'Container Café',
        category: 'Container Conversion',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80',
        description: '4 shipping containers converted into a trendy café and retail space.',
        details: 'Four 40ft shipping containers were transformed into a vibrant café and retail complex. Complete with full kitchen, seating area, and retail display space. The unique aesthetic has made it a popular destination.',
        duration: '21 Days',
        value: '₹28 Lakhs',
        location: 'Banjara Hills',
        client: 'F&B Entrepreneur',
        features: ['4 Container Units', 'Full Kitchen', 'Seating Area', 'Retail Space', 'Outdoor Deck'],
    },
    {
        id: 4,
        title: 'Modular School Building',
        category: 'Modular Construction',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
        description: '6-classroom modular school building delivered in 60 days.',
        details: 'A complete 6-classroom school building using modular construction. Includes administrative offices, restrooms, and a covered outdoor area. Fully compliant with educational building standards and delivered on time.',
        duration: '60 Days',
        value: '₹85 Lakhs',
        location: 'Warangal',
        client: 'Private School',
        features: ['6 Classrooms', 'Admin Block', 'Restrooms', 'Covered Play Area', 'Fire Safety Systems'],
    },
];

const PrefabProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Prefab Projects Portfolio | LIVINTINFRA"
                description="Explore our completed prefab construction projects — modular homes, steel frame structures, and container conversions across Hyderabad."
                keywords="prefab projects, modular home projects, container conversion, steel frame building, Hyderabad prefab"
                url="/prefab/projects"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Work</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Prefab<br /><span className="text-red-500">Projects</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Real projects, real results. See how we've transformed construction timelines with prefab solutions.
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Start Your<br />Prefab Project</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and discover how prefab can save you time and money.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/prefab/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/prefab/services" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">OUR SERVICES</Link>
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
                                    <Link to="/prefab/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET SIMILAR PROJECT</Link>
                                    <Link to="/prefab/services" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">OUR SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PrefabProjects;
