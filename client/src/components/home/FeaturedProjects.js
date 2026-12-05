import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const projects = [
    {
        id: 1,
        title: 'Modern Kitchen Design',
        category: 'Kitchen',
        image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Sleek modular kitchen with premium finishes and smart storage.',
        details: 'This contemporary kitchen features high-end modular cabinets with soft-close mechanisms, premium granite countertops, and state-of-the-art appliances. The design maximizes storage while maintaining a clean, minimalist aesthetic.',
        features: ['Modular Cabinets', 'Granite Countertops', 'Premium Appliances', 'LED Lighting', 'Breakfast Counter'],
        area: '250 sq ft', duration: '6 weeks', budget: '₹8–10 Lakhs',
    },
    {
        id: 2,
        title: 'Luxury Bedroom Suite',
        category: 'Bedroom',
        image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Elegant bedroom with custom furniture and ambient lighting.',
        details: 'A sophisticated bedroom design featuring custom-built wardrobes, plush upholstered headboard, and carefully curated lighting to create a serene retreat.',
        features: ['Custom Wardrobes', 'Upholstered Headboard', 'Ambient Lighting', 'Study Area', 'Walk-in Closet'],
        area: '300 sq ft', duration: '8 weeks', budget: '₹10–12 Lakhs',
    },
    {
        id: 3,
        title: 'Contemporary Office',
        category: 'Office',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Productive workspace with modern aesthetics and ergonomic design.',
        details: 'A modern office space designed for productivity and collaboration. Features ergonomic furniture, smart storage solutions, and acoustic panels for noise reduction.',
        features: ['Ergonomic Furniture', 'Smart Storage', 'Glass Partitions', 'Acoustic Panels', 'Cable Management'],
        area: '400 sq ft', duration: '10 weeks', budget: '₹12–15 Lakhs',
    },
];

const categoryColors = {
    Kitchen: 'bg-teal-50 text-teal-700',
    Bedroom: 'bg-blue-50 text-blue-700',
    Office: 'bg-indigo-50 text-indigo-700',
};

const FeaturedProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section className="bg-gray-50 py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-xs font-semibold mb-4">
                            <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                            Featured Work
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Our Latest Projects</h2>
                        <p className="text-gray-500 max-w-lg">A showcase of our finest interior design work across Hyderabad.</p>
                    </div>
                    <Link to="/gallery"
                        className="flex-shrink-0 inline-flex items-center gap-2 text-teal-600 font-semibold text-sm hover:text-teal-700 transition-colors">
                        View all projects
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </motion.div>

                {/* Project cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                            onClick={() => setSelected(project)}
                        >
                            <div className="relative h-52 overflow-hidden">
                                <img src={project.image} alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-3 left-3">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[project.category] || 'bg-gray-100 text-gray-700'}`}>
                                        {project.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="font-bold text-gray-900 text-base mb-1.5">{project.title}</h3>
                                <p className="text-sm text-gray-500 mb-4 leading-relaxed">{project.description}</p>
                                <div className="flex items-center justify-between text-xs text-gray-400">
                                    <span>{project.area}</span>
                                    <span>{project.duration}</span>
                                    <button className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                                        View Details →
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: '100%', opacity: 0 }}
                            className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="relative h-52 sm:h-64">
                                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                                <button onClick={() => setSelected(null)}
                                    className="absolute top-3 right-3 bg-white/90 p-2 rounded-full hover:bg-white transition-colors">
                                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                                <div className="absolute bottom-3 left-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[selected.category] || 'bg-gray-100 text-gray-700'}`}>
                                        {selected.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5 sm:p-6">
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{selected.title}</h2>
                                <p className="text-sm text-gray-500 mb-5 leading-relaxed">{selected.details}</p>

                                <div className="grid grid-cols-3 gap-3 mb-5">
                                    {[['Area', selected.area], ['Duration', selected.duration], ['Budget', selected.budget]].map(([label, val]) => (
                                        <div key={label} className="bg-gray-50 rounded-lg p-3 text-center">
                                            <div className="text-xs text-gray-400 mb-1">{label}</div>
                                            <div className="text-xs font-semibold text-gray-800">{val}</div>
                                        </div>
                                    ))}
                                </div>

                                <h4 className="font-semibold text-gray-900 text-sm mb-3">Key Features</h4>
                                <div className="grid grid-cols-2 gap-2 mb-5">
                                    {selected.features.map((f, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                                            <svg className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {f}
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <Link to="/consultation" onClick={() => setSelected(null)}
                                        className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold text-sm text-center transition-colors">
                                        Get Similar Design
                                    </Link>
                                    <Link to="/gallery" onClick={() => setSelected(null)}
                                        className="flex-1 py-2.5 border border-gray-200 hover:border-teal-400 text-gray-700 rounded-lg font-semibold text-sm text-center transition-colors">
                                        View Gallery
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default FeaturedProjects;
