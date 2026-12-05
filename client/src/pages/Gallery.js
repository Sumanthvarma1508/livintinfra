import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'interior', label: 'Interior Design' },
    { id: 'prefab', label: 'Prefab' },
    { id: 'food-kiosks', label: 'Food Kiosks' },
    { id: 'dome-homes', label: 'Dome Homes' },
    { id: 'furniture', label: 'Furniture' },
];

const projects = [
    { id: 1, title: 'Skyline Commercial Complex', category: 'infrastructure', location: 'HITEC City, Hyderabad', duration: '8 months', value: '₹2.4 Cr', client: 'Commercial Developer', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800', desc: 'A 6-storey commercial complex with full civil, MEP, and glazing works delivered on time and within budget.', tags: ['Civil Engineering', 'Glazing', 'MEP'] },
    { id: 2, title: 'Highway Expansion Project', category: 'infrastructure', location: 'Outer Ring Road, Hyderabad', duration: '14 months', value: '₹8.5 Cr', client: 'NHAI', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800', desc: 'A 12km highway expansion with dual carriageway, drainage systems, and road markings.', tags: ['Highway', 'Civil', 'Road Construction'] },
    { id: 3, title: 'Luxury Villa Interior', category: 'interior', location: 'Jubilee Hills, Hyderabad', duration: '10 weeks', value: '₹28 Lakhs', client: 'Private Residence', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', desc: 'Complete interior fit-out of a 4,200 sqft luxury villa including modular kitchen, wardrobes, and custom furniture.', tags: ['Modular Kitchen', 'Wardrobes', 'Custom Furniture'] },
    { id: 4, title: 'Corporate Office Fit-out', category: 'interior', location: 'HITEC City, Hyderabad', duration: '6 weeks', value: '₹22 Lakhs', client: 'Tech Company', img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800', desc: 'Complete office fit-out for a 50-seat tech company including workstations, conference room, and reception.', tags: ['Office Interiors', 'Commercial', 'Fit-out'] },
    { id: 5, title: 'Geodesic Glamping Resort', category: 'dome-homes', location: 'Araku Valley, AP', duration: '45 days', value: '₹1.2 Cr', client: 'Eco Resort', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', desc: '8-dome luxury glamping resort with private decks, ensuite bathrooms, and forest views.', tags: ['Geodesic Domes', 'Glamping', 'Eco Resort'] },
    { id: 6, title: 'Hilltop Dome Retreat', category: 'dome-homes', location: 'Araku Valley, AP', duration: '20 days', value: '₹18 Lakhs', client: 'Private Owner', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', desc: 'A 7m geodesic dome home perched on a hilltop with panoramic views and full interior fit-out.', tags: ['Dome Home', 'Residential', 'Off-grid'] },
    { id: 7, title: 'Dome Event Space', category: 'dome-homes', location: 'Hyderabad', duration: '15 days', value: '₹35 Lakhs', client: 'Corporate Client', img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800', desc: 'A 20m diameter event dome for a corporate product launch with AV, lighting, and climate control.', tags: ['Event Dome', 'Corporate', 'Large Span'] },
    { id: 8, title: 'Chai Corner Street Kiosk', category: 'food-kiosks', location: 'Banjara Hills, Hyderabad', duration: '12 days', value: '₹3.2 Lakhs', client: 'F&B Startup', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800', desc: 'A fully branded street food kiosk with custom signage, built-in storage, and weather-resistant materials.', tags: ['Street Kiosk', 'Branding', 'F&B'] },
    { id: 9, title: 'Burger Bar Mall Kiosk', category: 'food-kiosks', location: 'Inorbit Mall, Hyderabad', duration: '18 days', value: '₹8 Lakhs', client: 'Burger Brand', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800', desc: 'Premium mall kiosk with stainless steel counters, integrated fryer and grill, POS system, and full brand identity.', tags: ['Mall Kiosk', 'F&B', 'Premium'] },
    { id: 10, title: '3-Bedroom Modular Villa', category: 'prefab', location: 'Hyderabad', duration: '45 days', value: '₹45 Lakhs', client: 'Private Residential', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', desc: 'A fully modular 3-bedroom villa assembled on-site in just 45 days with premium finishes throughout.', tags: ['Modular Home', 'Prefab', 'Residential'] },
    { id: 11, title: 'Steel Frame Warehouse', category: 'prefab', location: 'Secunderabad', duration: '30 days', value: '₹85 Lakhs', client: 'Logistics Company', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800', desc: 'A 12,000 sqft clear-span prefab warehouse erected in 30 days with loading docks and mezzanine floor.', tags: ['Steel Frame', 'Warehouse', 'Industrial'] },
    { id: 12, title: 'Restaurant Furniture Set', category: 'furniture', location: 'Gachibowli, Hyderabad', duration: '25 days', value: '₹14 Lakhs', client: 'Fine Dining Restaurant', img: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800', desc: 'Custom furniture for a 60-cover fine dining restaurant — solid teak tables, upholstered chairs, and a custom host stand.', tags: ['Commercial Furniture', 'Restaurant', 'Custom'] },
    { id: 13, title: 'Luxury Villa Living Room', category: 'furniture', location: 'Jubilee Hills, Hyderabad', duration: '21 days', value: '₹8 Lakhs', client: 'Private Villa', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', desc: 'Complete custom living room set in walnut veneer with premium upholstery for a luxury villa.', tags: ['Living Room', 'Custom', 'Premium'] },
];

const Gallery = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selected, setSelected] = useState(null);

    const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

    return (
        <>
            <SEO
                title="Case Studies | Our Projects Portfolio | LIVINTINFRA"
                description="Explore LIVINTINFRA's completed projects across infrastructure, interior design, prefab construction, food kiosks, dome homes, and custom furniture in Hyderabad."
                keywords="LIVINTINFRA projects, case studies, interior design portfolio, infrastructure projects, prefab construction, dome homes, food kiosks, Hyderabad"
                ogImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">

                {/* Accent line */}
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-20 sm:py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center opacity-15"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }} />
                    <div className="absolute inset-0 bg-black" style={{ opacity: 0.85 }} />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                Real Projects. Real Results.
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Case Studies &
                                <span className="block text-red-500">Project Portfolio</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
                                50+ completed projects across 6 service verticals. Every project tells a story of precision, accountability, and results that exceed expectations.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* FILTER */}
                <section className="bg-neutral-950 border-b border-white border-opacity-10 sticky top-14 sm:top-16 z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
                            {categories.map((cat) => (
                                <button key={cat.id} onClick={() => setActiveFilter(cat.id)}
                                    className={`flex-shrink-0 px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors ${activeFilter === cat.id
                                        ? 'bg-red-600 text-white'
                                        : 'text-gray-500 hover:text-white'}`}>
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROJECTS GRID */}
                <section className="py-16 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <AnimatePresence>
                                {filtered.map((project, i) => (
                                    <motion.div key={project.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                                        className="group bg-neutral-950 border border-white border-opacity-5 cursor-pointer hover:border-red-600 hover:border-opacity-30 transition-all duration-300" onClick={() => setSelected(project)}>
                                        <div className="relative h-64 overflow-hidden">
                                            <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-400 bg-black bg-opacity-60 px-3 py-1">
                                                    {categories.find(c => c.id === project.category)?.label}
                                                </span>
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black to-transparent">
                                                <h3 className="text-white font-black text-lg leading-tight group-hover:text-red-400 transition-colors">{project.title}</h3>
                                                <p className="text-gray-400 text-xs mt-1">{project.location}</p>
                                            </div>
                                        </div>
                                        <div className="p-5 border-t border-white border-opacity-5">
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{project.desc}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {project.tags.map(tag => (
                                                    <span key={tag} className="text-xs text-gray-500 border border-gray-800 px-2 py-0.5">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {filtered.length === 0 && (
                            <div className="text-center py-20">
                                <p className="text-gray-500 text-lg">No projects in this category yet.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Your Project Next</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                                Ready to Add Your<br />Project to This List?
                            </h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
                                Book a free consultation and let's start planning your project today.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/consultation" className="px-10 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">
                                    FREE CONSULTATION
                                </Link>
                                <Link to="/about" className="px-10 py-4 border-2 border-white text-white font-black text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
                                    ABOUT US
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>

            {/* PROJECT MODAL */}
            <AnimatePresence>
                {selected && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
                        onClick={() => setSelected(null)}>
                        <motion.div initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 30 }}
                            className="bg-neutral-950 border border-white border-opacity-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto"
                            onClick={e => e.stopPropagation()}>
                            <div className="relative h-56 sm:h-72 overflow-hidden">
                                <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 bg-black bg-opacity-60 p-2 text-white hover:text-red-400 transition-colors text-lg">✕</button>
                                <div className="absolute bottom-4 left-6">
                                    <span className="text-red-400 text-xs font-bold tracking-widest uppercase block mb-1">{categories.find(c => c.id === selected.category)?.label}</span>
                                    <h2 className="text-2xl font-black text-white">{selected.title}</h2>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selected.desc}</p>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                                    {[['Location', selected.location], ['Duration', selected.duration], ['Value', selected.value], ['Client', selected.client]].map(([label, val]) => (
                                        <div key={label} className="bg-black p-3 text-center">
                                            <div className="text-xs text-gray-500 mb-1">{label}</div>
                                            <div className="text-xs font-bold text-white">{val}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {selected.tags.map(tag => <span key={tag} className="text-xs text-gray-400 border border-gray-700 px-3 py-1">{tag}</span>)}
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/consultation" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-black text-center text-sm tracking-wide hover:bg-red-500 transition-colors">START SIMILAR PROJECT</Link>
                                    <button onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm hover:bg-white hover:bg-opacity-5 transition-colors">CLOSE</button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Gallery;
