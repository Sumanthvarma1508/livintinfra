import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const projects = [
    {
        id: 1,
        title: 'Luxury Villa Interior',
        category: 'Full Home Design',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Complete interior fit-out of a 4,200 sqft luxury villa in Jubilee Hills.',
        details: 'A complete interior transformation of a 4,200 sqft luxury villa. The project included modular kitchen, custom wardrobes, false ceiling with integrated lighting, premium flooring, and bespoke furniture throughout all rooms.',
        duration: '10 weeks', value: '₹28 Lakhs', location: 'Jubilee Hills, Hyderabad', client: 'Private Residence',
        features: ['Modular Kitchen', 'Custom Wardrobes', 'False Ceiling', 'Premium Flooring', 'Bespoke Furniture'],
    },
    {
        id: 2,
        title: 'Modern Modular Kitchen',
        category: 'Kitchen Design',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Sleek modular kitchen with premium finishes and smart storage solutions.',
        details: 'A contemporary modular kitchen featuring high-end cabinets with soft-close mechanisms, premium granite countertops, integrated appliances, and LED lighting. The design maximizes storage while maintaining a clean, minimalist aesthetic.',
        duration: '6 weeks', value: '₹8 Lakhs', location: 'Banjara Hills, Hyderabad', client: 'Private Residence',
        features: ['Modular Cabinets', 'Granite Countertops', 'Integrated Appliances', 'LED Lighting', 'Breakfast Counter'],
    },
    {
        id: 3,
        title: 'Corporate Office Fit-out',
        category: 'Office Interiors',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Complete office fit-out for a 50-seat tech company in HITEC City.',
        details: 'A complete office transformation for a 50-seat tech company. Includes open-plan workstations, glass-partitioned meeting rooms, a reception counter, breakout area, and acoustic panels for noise reduction.',
        duration: '6 weeks', value: '₹22 Lakhs', location: 'HITEC City, Hyderabad', client: 'Tech Company',
        features: ['50 Workstations', 'Glass Partitions', 'Meeting Rooms', 'Reception Counter', 'Acoustic Panels'],
    },
    {
        id: 4,
        title: 'Master Bedroom Suite',
        category: 'Bedroom Design',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Luxury master bedroom with custom wardrobe and ambient lighting.',
        details: 'A sophisticated master bedroom featuring a custom-built floor-to-ceiling wardrobe with mirror panels, an upholstered headboard, layered ambient lighting, and a dedicated dressing area.',
        duration: '4 weeks', value: '₹9 Lakhs', location: 'Gachibowli, Hyderabad', client: 'Private Residence',
        features: ['Floor-to-Ceiling Wardrobe', 'Upholstered Headboard', 'Ambient Lighting', 'Dressing Area', 'Mirror Panels'],
    },
    {
        id: 5,
        title: 'Living Room Transformation',
        category: 'Living Room',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Contemporary living room with custom TV unit and feature wall.',
        details: 'A complete living room redesign featuring a custom TV wall unit with integrated storage, a textured feature wall, new flooring, and curated furniture selection that balances comfort with contemporary aesthetics.',
        duration: '3 weeks', value: '₹6 Lakhs', location: 'Kondapur, Hyderabad', client: 'Private Residence',
        features: ['Custom TV Unit', 'Feature Wall', 'New Flooring', 'Furniture Selection', 'Lighting Design'],
    },
    {
        id: 6,
        title: 'Luxury Bathroom Renovation',
        category: 'Bathroom Design',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Premium bathroom renovation with imported tiles and fixtures.',
        details: 'A complete bathroom transformation using imported Italian tiles, premium sanitary fixtures, a frameless glass shower enclosure, and custom vanity unit. The design creates a spa-like experience at home.',
        duration: '3 weeks', value: '₹7 Lakhs', location: 'Jubilee Hills, Hyderabad', client: 'Private Residence',
        features: ['Imported Italian Tiles', 'Premium Fixtures', 'Frameless Glass Shower', 'Custom Vanity', 'Heated Flooring'],
    },
    {
        id: 7,
        title: 'Home Renovation — 3BHK',
        category: 'Home Renovation',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Complete 3BHK renovation including all rooms, flooring, and false ceiling.',
        details: 'A complete renovation of a 1,800 sqft 3BHK apartment. The project covered all rooms with new flooring, false ceiling with LED lighting, fresh paint, modular kitchen, and wardrobe upgrades throughout.',
        duration: '8 weeks', value: '₹18 Lakhs', location: 'Madhapur, Hyderabad', client: 'Private Residence',
        features: ['All Rooms Covered', 'New Flooring', 'False Ceiling', 'Modular Kitchen', 'Wardrobe Upgrades'],
    },
    {
        id: 8,
        title: 'Kids Bedroom Design',
        category: 'Bedroom Design',
        status: 'Completed',
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        description: 'Fun and functional kids bedroom with study area and storage.',
        details: 'A vibrant kids bedroom designed for both play and study. Features a custom bunk bed with integrated storage, a dedicated study desk, themed wallpaper, and smart storage solutions that grow with the child.',
        duration: '2 weeks', value: '₹4 Lakhs', location: 'Kukatpally, Hyderabad', client: 'Private Residence',
        features: ['Custom Bunk Bed', 'Study Desk', 'Themed Wallpaper', 'Smart Storage', 'Play Area'],
    },
];

const categoryColors = {
    'Full Home Design': 'text-red-400',
    'Kitchen Design': 'text-red-400',
    'Office Interiors': 'text-red-400',
    'Bedroom Design': 'text-red-400',
    'Living Room': 'text-red-400',
    'Bathroom Design': 'text-red-400',
    'Home Renovation': 'text-red-400',
};

const InteriorProjects = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Interior Design Projects | Our Portfolio | LIVINTINFRA"
                description="Explore LIVINTINFRA's completed interior design projects — modular kitchens, bedroom designs, office fit-outs, living rooms, and complete home renovations in Hyderabad."
                keywords="interior design projects, modular kitchen portfolio, bedroom design, office interiors, home renovation, Hyderabad interior design"
                url="/interior/projects"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-20 sm:py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center opacity-15"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black" style={{ opacity: 0.85 }} />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                Interior Design Portfolio
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Our Interior
                                <span className="block text-red-500">Design Projects</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
                                Real spaces, real transformations. Browse our completed interior design projects across Hyderabad.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* PROJECTS GRID */}
                <section className="py-16 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {projects.map((project, i) => (
                                <motion.div key={project.id}
                                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }}
                                    className="group bg-black cursor-pointer" onClick={() => setSelected(project)}>
                                    <div className="relative h-60 overflow-hidden">
                                        <img src={project.image} alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            <span className="bg-red-600 text-white text-xs font-bold tracking-widest uppercase px-3 py-1">{project.status}</span>
                                        </div>
                                        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black to-transparent">
                                            <div className={`text-xs font-bold tracking-widest uppercase mb-1 ${categoryColors[project.category] || 'text-red-400'}`}>{project.category}</div>
                                            <h3 className="text-white font-black text-lg leading-tight group-hover:text-red-400 transition-colors">{project.title}</h3>
                                        </div>
                                    </div>
                                    <div className="p-5 border-t border-white border-opacity-5">
                                        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
                                        <div className="grid grid-cols-3 gap-2 text-center">
                                            {[['⏱', project.duration], ['💰', project.value], ['📍', project.location.split(',')[0]]].map(([icon, val], j) => (
                                                <div key={j} className="bg-neutral-950 p-2">
                                                    <div className="text-xs">{icon}</div>
                                                    <div className="text-xs font-semibold text-gray-300 mt-0.5 truncate">{val}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-24 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Your Project Next</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
                                Ready to Transform<br />Your Space?
                            </h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
                                Book a free consultation and let's start planning your interior design project today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/consultation" className="px-10 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">
                                    FREE CONSULTATION
                                </Link>
                                <Link to="/interior/services" className="px-10 py-4 border-2 border-white text-white font-black text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
                                    OUR SERVICES
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {selected && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
                        onClick={() => setSelected(null)}>
                        <motion.div initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }}
                            transition={{ type: 'spring', damping: 30 }}
                            className="bg-neutral-900 border border-white border-opacity-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto"
                            onClick={e => e.stopPropagation()}>
                            <div className="relative h-52 sm:h-64 overflow-hidden">
                                <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 bg-black bg-opacity-60 p-2 text-white hover:text-red-400 transition-colors text-lg">✕</button>
                                <div className="absolute bottom-4 left-5">
                                    <span className="text-red-400 text-xs font-bold tracking-widest uppercase block mb-1">{selected.category}</span>
                                    <h2 className="text-xl font-black text-white">{selected.title}</h2>
                                </div>
                            </div>
                            <div className="p-5 sm:p-6">
                                <p className="text-gray-400 text-sm leading-relaxed mb-5">{selected.details}</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                                    {[['Duration', selected.duration], ['Value', selected.value], ['Location', selected.location], ['Client', selected.client]].map(([label, val]) => (
                                        <div key={label} className="bg-black p-3 text-center">
                                            <div className="text-xs text-gray-500 mb-1">{label}</div>
                                            <div className="text-xs font-bold text-white">{val}</div>
                                        </div>
                                    ))}
                                </div>
                                <h4 className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Key Features</h4>
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {selected.features.map(f => (
                                        <span key={f} className="text-xs text-gray-400 border border-gray-700 px-3 py-1">{f}</span>
                                    ))}
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/consultation" onClick={() => setSelected(null)}
                                        className="flex-1 py-3 bg-red-600 text-white font-black text-center text-sm tracking-wide hover:bg-red-500 transition-colors">
                                        START SIMILAR PROJECT
                                    </Link>
                                    <button onClick={() => setSelected(null)}
                                        className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm hover:bg-white hover:bg-opacity-5 transition-colors">
                                        CLOSE
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default InteriorProjects;
