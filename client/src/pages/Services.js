import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const services = [
    {
        title: 'Modular Kitchen',
        description: 'Custom modular kitchen designs with premium cabinets, smart storage, and modern appliance integration.',
        features: ['Custom Cabinet Design', 'Premium Appliance Integration', 'Smart Storage Solutions', 'Modern Lighting', 'Countertop Selection', 'Backsplash Design'],
        details: 'Transform your kitchen into a culinary masterpiece with our custom modular designs. We handle everything from cabinet design and installation to appliance integration, smart storage, and premium countertops.',
        benefits: ['Maximized kitchen space', 'Premium quality materials', 'Smart storage solutions', 'Professional installation', 'On-time delivery'],
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        price: 'From ₹12,50,000',
    },
    {
        title: 'Wardrobe Solutions',
        description: 'Custom wardrobes and space-saving storage solutions with sliding doors and premium hardware.',
        features: ['Custom Wardrobe Design', 'Sliding Door Systems', 'Interior Organizers', 'Mirror Integration', 'Premium Hardware', 'Space-Saving Design'],
        details: 'Maximize your storage with custom-designed wardrobes. From sliding door systems to built-in organizers and mirror panels, we create wardrobes that are both functional and beautiful.',
        benefits: ['Maximized storage space', 'Custom fit to your room', 'Premium finishes', 'Durable construction', 'Organized living'],
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
        price: 'From ₹4,15,000',
    },
    {
        title: 'TV Units',
        description: 'Custom TV units and entertainment centers with cable management and integrated lighting.',
        features: ['Custom TV Unit Design', 'Cable Management', 'Media Storage', 'Integrated Lighting', 'Sound System Ready', 'Modern Styles'],
        details: 'Create stunning entertainment spaces with custom TV units and media storage. We design units that accommodate your TV, sound system, and media collection while keeping cables hidden and the look clean.',
        benefits: ['Clean cable management', 'Perfect size for your TV', 'Integrated lighting', 'Ample media storage', 'Unique design'],
        image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&q=80',
        price: 'From ₹2,50,000',
    },
    {
        title: 'Study Tables',
        description: 'Ergonomic study tables and home office furniture for productive workspaces.',
        features: ['Ergonomic Desk Design', 'Built-in Storage', 'Cable Management', 'Adjustable Lighting', 'Comfortable Seating', 'Tech Integration'],
        details: 'Design productive workspaces with ergonomic study tables and office furniture. From student desks to full home office setups, we create workspaces that enhance focus and productivity.',
        benefits: ['Enhanced productivity', 'Ergonomic comfort', 'Organized workspace', 'Durable construction', 'Custom dimensions'],
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        price: 'From ₹1,65,000',
    },
    {
        title: 'False Ceiling',
        description: 'Elegant false ceiling designs with integrated LED lighting and acoustic solutions.',
        features: ['Gypsum & POP Designs', 'Integrated LED Lighting', 'Acoustic Solutions', 'Decorative Patterns', 'AC Integration', 'Fire-Resistant Materials'],
        details: 'Transform your ceilings with elegant false ceiling designs. We work with gypsum, POP, and modern materials to create ceilings that enhance the look of any room while integrating lighting and AC systems seamlessly.',
        benefits: ['Enhanced room aesthetics', 'Integrated lighting', 'Acoustic improvement', 'Hides wiring & pipes', 'Energy efficient'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        price: 'From ₹3,30,000',
    },
    {
        title: 'Lighting',
        description: 'Custom lighting design and installation with smart controls and energy-efficient LED systems.',
        features: ['LED Lighting Installation', 'Smart Lighting Controls', 'Decorative Fixtures', 'Task & Ambient Lighting', 'Energy-Efficient', 'Automated Systems'],
        details: 'Illuminate your spaces with custom lighting designs. From ambient and task lighting to decorative fixtures and smart automation, we create lighting schemes that transform the mood and functionality of every room.',
        benefits: ['Perfect ambience', 'Energy savings', 'Smart control', 'Professional installation', 'Long-lasting LEDs'],
        image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800&q=80',
        price: 'From ₹1,25,000',
    },
    {
        title: 'Wallpaper',
        description: 'Premium wallpaper installation and decorative wall treatments for stunning accent walls.',
        features: ['Premium Wallpaper', 'Textured Wall Finishes', 'Accent Wall Designs', 'Wall Decals', 'Moisture-Resistant Options', 'Easy Maintenance'],
        details: 'Transform your walls with premium wallpapers and decorative treatments. We offer a wide range of textures, patterns, and finishes to create accent walls and feature spaces that define your interior.',
        benefits: ['Instant room transformation', 'Wide design range', 'Moisture resistant options', 'Professional installation', 'Easy to maintain'],
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        price: 'From ₹83,000',
    },
    {
        title: 'Wall Paint',
        description: 'Professional painting services with expert color consultation and premium finish options.',
        features: ['Color Consultation', 'Premium Paint Application', 'Texture & Finish Options', 'Wall Preparation', 'Eco-Friendly Options', 'Long-Lasting Finishes'],
        details: 'Professional painting services with expert color consultation. We help you choose the perfect palette, prepare surfaces properly, and apply premium paints with flawless finishes that last for years.',
        benefits: ['Expert color guidance', 'Flawless finish', 'Premium paint quality', 'Long-lasting results', 'Eco-friendly options'],
        image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
        price: 'From ₹41,500',
    },
    {
        title: 'Bathroom',
        description: 'Complete bathroom design and renovation with premium fixtures, tiling, and waterproofing.',
        features: ['Complete Renovation', 'Premium Fixtures', 'Waterproofing', 'Modern Tile Work', 'Lighting & Ventilation', 'Storage Solutions'],
        details: 'Create luxurious and functional bathrooms with our complete design and renovation service. From waterproofing and tiling to premium fixtures and smart storage, we handle every detail of your bathroom transformation.',
        benefits: ['Luxury bathroom experience', 'Waterproof guarantee', 'Premium fixtures', 'Smart storage', 'Professional finish'],
        image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80',
        price: 'From ₹8,30,000',
    },
    {
        title: 'Pooja Unit',
        description: 'Sacred spaces designed with traditional aesthetics, custom storage, and integrated lighting.',
        features: ['Traditional & Modern Designs', 'Custom Storage', 'Integrated Lighting', 'Premium Wood Finishes', 'Ventilation', 'Easy Maintenance'],
        details: 'Sacred spaces designed with reverence and craftsmanship. Our pooja units blend traditional aesthetics with modern functionality, featuring custom storage for religious items, integrated lighting, and premium wood finishes.',
        benefits: ['Dedicated sacred space', 'Custom storage', 'Beautiful lighting', 'Premium materials', 'Traditional craftsmanship'],
        image: 'https://images.unsplash.com/photo-1609766975828-e0ff8c97e8e7?w=800&q=80',
        price: 'From ₹2,08,000',
    },
    {
        title: 'Foyer',
        description: 'Stunning foyer and entrance designs that create impressive first impressions.',
        features: ['Entrance Design', 'Shoe Storage', 'Mirror & Console', 'Lighting Design', 'Flooring & Wall Treatments', 'Security Integration'],
        details: 'Create impressive first impressions with stunning foyer and entrance designs. We design entrances that are both welcoming and functional, with smart storage, beautiful lighting, and premium materials.',
        benefits: ['Impressive first impression', 'Smart shoe storage', 'Beautiful lighting', 'Premium materials', 'Functional design'],
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
        price: 'From ₹1,65,000',
    },
    {
        title: 'Movable Furniture',
        description: 'Flexible and stylish movable furniture that adapts to your changing needs.',
        features: ['Modular Systems', 'Multi-Functional Pieces', 'Easy Assembly', 'Space-Saving Designs', 'Quality Materials', 'Customizable Configs'],
        details: 'Flexible and stylish movable furniture that adapts to your changing needs. From modular sofa systems to multi-functional storage pieces, we create furniture that works harder and looks better.',
        benefits: ['Flexible arrangement', 'Multi-functional use', 'Easy to move', 'Space-saving', 'Quality construction'],
        image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80',
        price: 'From ₹2,50,000',
    },
    {
        title: 'Kids Bedroom',
        description: 'Fun, safe, and functional bedroom designs that grow with your children.',
        features: ['Age-Appropriate Themes', 'Safety-Focused Furniture', 'Study & Play Areas', 'Ample Storage', 'Easy-Clean Materials', 'Growth-Adaptable Design'],
        details: 'Fun, safe, and functional bedroom designs that grow with your children. We create spaces that inspire creativity, support study, and provide ample storage — all with child-safe materials and finishes.',
        benefits: ['Child-safe materials', 'Inspiring design', 'Study & play zones', 'Ample storage', 'Grows with your child'],
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
        price: 'From ₹4,15,000',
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
    { q: 'How long does an interior design project take?', a: 'Timelines vary by scope. A single room typically takes 2–4 weeks. Full home interiors take 6–12 weeks depending on complexity and material availability.' },
    { q: 'Do you provide 3D designs before starting?', a: 'Yes. We provide detailed 3D visualizations for approval before any work begins, so you know exactly what to expect.' },
    { q: 'What is your payment structure?', a: 'We work on a milestone-based structure: 40% on signing, 40% at mid-project, and 20% on completion. Custom arrangements are available.' },
    { q: 'Do you handle procurement of materials?', a: 'Yes, we handle all material procurement, quality checks, and delivery coordination as part of our full-service offering.' },
];

const Services = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Interior Design Services | Modular Kitchen, Wardrobe & More | LIVINTINFRA"
                description="Complete interior design services in Mumbai: modular kitchens, wardrobes, TV units, false ceiling, lighting, bathroom design, and more."
                keywords="interior design services, modular kitchen design, wardrobe solutions, TV unit design, false ceiling, lighting design, bathroom renovation, pooja unit, kids bedroom, Mumbai interiors"
                ogImage="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1200&q=80"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Interior Design</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Our Interior<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Complete interior solutions for your dream space — from modular kitchens to kids bedrooms.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section className="py-20 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (i % 6) * 0.07 }}>
                                    <div className="group relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelected(service)}>
                                        <div className="relative h-48 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Interiors</span>
                                            </div>
                                            <div className="absolute top-4 right-4">
                                                <span className="text-xs font-bold text-white bg-black bg-opacity-70 px-2 py-1">{service.price}</span>
                                            </div>
                                        </div>
                                        <div className="p-5 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-lg font-black text-white mb-1.5 group-hover:text-red-500 transition-colors">{service.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-3">{service.description}</p>
                                            <div className="flex flex-wrap gap-1.5 mb-3">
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

                {/* PROCESS */}
                <section className="py-20 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">How We Work</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white">Our 4-Step Process</h2>
                        </motion.div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white bg-opacity-10">
                            {[
                                { num: '01', title: 'Consult', desc: 'Free consultation to understand your vision, space, and budget.' },
                                { num: '02', title: 'Design', desc: 'We create detailed 3D designs for your approval before any work begins.' },
                                { num: '03', title: 'Select', desc: 'Choose materials, finishes, and fittings from our curated collections.' },
                                { num: '04', title: 'Build', desc: 'Our skilled team executes the project with precision and care.' },
                            ].map((step, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-black p-8 text-center">
                                    <div className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">{step.num}</div>
                                    <h3 className="text-white font-black text-xl mb-2">{step.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 bg-black">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 text-center">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white">Frequently Asked</h2>
                        </motion.div>
                        <div>{faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}</div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-neutral-950">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Ready to Transform<br />Your Space?</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let our designers bring your vision to life.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/consultation" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">FREE CONSULTATION</Link>
                                <Link to="/gallery" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW GALLERY</Link>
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
                                    <h2 className="text-xl font-black text-white">{selected.title}</h2>
                                    <span className="text-red-400 text-xs font-bold">{selected.price}</span>
                                </div>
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
                                    <Link to="/consultation" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/gallery" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">VIEW GALLERY</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Services;
