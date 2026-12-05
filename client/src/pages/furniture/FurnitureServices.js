import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Living Room Furniture',
        description: 'Bespoke sofas, coffee tables, TV units, and entertainment centers crafted to your exact specifications.',
        features: ['Custom Sofa Design', 'Coffee & Side Tables', 'Entertainment Units', 'Premium Upholstery'],
        details: 'Our custom living room furniture is designed and crafted to perfectly fit your space and lifestyle. From statement sofas in premium fabrics to bespoke entertainment units in solid wood, every piece is built with meticulous attention to detail and lasting quality.',
        benefits: ['Perfect fit for your space', 'Unique one-of-a-kind design', 'Premium materials only', 'Long-lasting durability', 'Personalized to your style'],
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    },
    {
        title: 'Bedroom Furniture',
        description: 'Custom beds, wardrobes, dressing tables, and complete bedroom sets for ultimate comfort.',
        features: ['Custom Bed Frames', 'Built-in Wardrobes', 'Dressing Tables', 'Storage Ottomans'],
        details: 'Transform your bedroom into a sanctuary with our custom furniture solutions. From king-size platform beds with upholstered headboards to floor-to-ceiling wardrobes with mirror panels, we design and build bedroom furniture that maximizes space and reflects your personal style.',
        benefits: ['Maximized storage space', 'Perfect bedroom fit', 'Quality sleep environment', 'Timeless design', 'Durable construction'],
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    },
    {
        title: 'Office & Study Furniture',
        description: 'Ergonomic desks, bookshelves, and study furniture for productive home and office workspaces.',
        features: ['Executive Desks', 'Ergonomic Design', 'Cable Management', 'Bookshelf Systems'],
        details: 'Our office and study furniture combines ergonomic design with aesthetic excellence. From executive desks in premium wood to full home office setups with integrated cable management and storage, we create workspaces that enhance productivity and inspire creativity.',
        benefits: ['Enhanced productivity', 'Ergonomic comfort', 'Organized workspace', 'Professional appearance', 'Durable commercial grade'],
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
    },
    {
        title: 'Dining Room Furniture',
        description: 'Custom dining tables, chairs, sideboards, and complete dining room sets for every style.',
        features: ['Solid Wood Tables', 'Custom Chair Design', 'Sideboards & Buffets', 'Bench Seating'],
        details: 'Our custom dining furniture creates the perfect setting for family meals and entertaining. From solid teak dining tables to upholstered dining chairs and custom sideboards, every piece is crafted to bring warmth and elegance to your dining space.',
        benefits: ['Heirloom quality pieces', 'Perfect size for your space', 'Matching set design', 'Durable solid wood', 'Timeless aesthetic'],
        image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80',
    },
    {
        title: 'Commercial Furniture',
        description: 'Complete commercial furniture fit-outs for restaurants, hotels, offices, and retail spaces.',
        features: ['Restaurant Seating', 'Hotel Room Furniture', 'Reception Counters', 'Retail Displays'],
        details: 'Our commercial furniture service delivers complete fit-outs for restaurants, hotels, offices, and retail spaces. We design and manufacture furniture that meets commercial durability standards while maintaining the aesthetic quality your brand demands.',
        benefits: ['Commercial grade durability', 'Brand-consistent design', 'Bulk order capability', 'On-time delivery', 'Full fit-out service'],
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    },
    {
        title: 'Furniture Design Consultation',
        description: 'Expert furniture design consultation to plan your perfect custom furniture project.',
        features: ['3D Design Visualization', 'Material Selection', 'Space Planning', 'Budget Planning'],
        details: 'Our furniture design consultation service helps you visualize and plan your perfect custom furniture before a single piece of wood is cut. We provide detailed 3D visualizations, material samples, space planning, and accurate cost estimates.',
        benefits: ['Clear design vision', 'Informed material choices', 'Optimized space usage', 'Accurate cost planning', 'No surprises on delivery'],
        image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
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
    { q: 'How long does custom furniture take to deliver?', a: 'Most custom furniture pieces take 15–30 days from design approval to delivery. Complex or large orders may take 30–45 days.' },
    { q: 'What materials do you use?', a: 'We use premium solid wood (teak, walnut, oak), engineered wood, premium fabrics, and high-quality hardware. Material samples are provided during consultation.' },
    { q: 'Can I see a 3D design before production?', a: 'Yes. We provide detailed 3D visualizations for approval before any production begins, so you know exactly what you\'re getting.' },
    { q: 'Do you offer installation?', a: 'Yes, all our furniture comes with professional installation at your location. We handle delivery, assembly, and placement.' },
];

const FurnitureServices = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Custom Furniture Services | Living Room, Bedroom & Commercial | LIVINTINFRA"
                description="Complete custom furniture services: living room, bedroom, office, dining, commercial furniture, and design consultation. Bespoke craftsmanship for every space."
                keywords="custom furniture services, living room furniture, bedroom furniture, office furniture, dining furniture, commercial furniture, furniture design"
                url="/furniture/services"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">What We Craft</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Furniture<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Every piece crafted to order — bespoke furniture for homes, offices, and commercial spaces.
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
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Furniture</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Craft Your<br />Perfect Furniture</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let us design furniture that's uniquely yours.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/furniture/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/furniture/projects" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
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
                                    <Link to="/furniture/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/furniture/projects" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">ALL PROJECTS</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FurnitureServices;
