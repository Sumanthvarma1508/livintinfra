import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Modular Home Construction',
        description: 'Factory-precision modular homes assembled on-site in a fraction of traditional build time.',
        features: ['Custom Floor Plans', 'Factory Quality Control', 'On-site Assembly', 'Energy-Efficient Insulation'],
        details: 'Our modular home construction service delivers precision-engineered homes built in a controlled factory environment. Each module is constructed to exact specifications, ensuring consistent quality, faster delivery, and significantly reduced waste compared to traditional construction methods.',
        benefits: ['50% faster than traditional build', 'Consistent factory quality', 'Reduced material waste', 'Lower overall cost', 'Relocatable options available'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    },
    {
        title: 'Steel Frame Structures',
        description: 'High-strength steel frame systems for warehouses, offices, schools, and residential buildings.',
        features: ['Large Open Spans', 'Fire Resistant Options', 'Easy Modifications', 'Corrosion Protection'],
        details: 'Our steel frame prefab structures combine engineering excellence with rapid construction. The modular steel system allows for large open spans, easy future modifications, and rapid erection timelines without compromising structural integrity or safety.',
        benefits: ['Rapid construction timeline', 'Design flexibility', 'Long-term durability', 'Low maintenance costs', 'Scalable to any size'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    },
    {
        title: 'Container Conversions',
        description: 'Shipping containers transformed into stunning homes, offices, cafés, and retail spaces.',
        features: ['Full Interior Fit-out', 'Insulation & Weatherproofing', 'Electrical & Plumbing', 'Custom Windows & Doors'],
        details: 'We transform standard ISO shipping containers into beautiful, functional spaces. From single-container studios to multi-container complexes, every conversion includes full insulation, electrical, plumbing, and premium interior finishing.',
        benefits: ['Eco-friendly repurposing', 'Extremely durable structure', 'Unique aesthetic appeal', 'Portable & relocatable', 'Quick installation time'],
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    },
    {
        title: 'Portable Site Offices',
        description: 'Ready-to-deploy portable offices and site facilities for construction and industrial projects.',
        features: ['Rapid Deployment', 'Climate Controlled', 'Fully Furnished Options', 'Stackable Units'],
        details: 'Our portable site offices provide immediate, professional workspace solutions for construction sites, events, and temporary facilities. Available in various configurations with full electrical, HVAC, and networking capabilities.',
        benefits: ['Same-day deployment', 'No foundation required', 'Fully customizable', 'Reusable & relocatable', 'Cost-effective solution'],
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    },
    {
        title: 'Prefab Warehouses',
        description: 'Large-span prefab warehouse and industrial structures built fast and to specification.',
        features: ['Clear Span Designs', 'Loading Dock Integration', 'Mezzanine Floors', 'Industrial Flooring'],
        details: 'Our prefab warehouse and industrial structures deliver large-span, high-clearance buildings rapidly. Using advanced steel frame systems, we construct warehouses, factories, and distribution centers that meet all industrial requirements.',
        benefits: ['Fast construction timeline', 'Large clear spans', 'Customizable layouts', 'Cost-effective per sqft', 'Expandable design'],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    },
    {
        title: 'Prefab Consultation',
        description: 'Expert consultation and design services to plan your perfect prefab project from concept to delivery.',
        features: ['3D Design Visualization', 'Cost Estimation', 'Site Assessment', 'Permit Assistance'],
        details: 'Our prefab consultation service guides you through every decision from initial concept to final delivery. We provide detailed 3D visualizations, accurate cost estimates, site assessments, and full permit assistance to ensure your project runs smoothly.',
        benefits: ['Clear project roadmap', 'Accurate cost planning', 'Risk identification', 'Regulatory compliance', 'Expert guidance throughout'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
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
    { q: 'How much faster is prefab vs traditional construction?', a: 'Prefab construction is typically 40–60% faster. Since components are manufactured in parallel with site preparation, overall timelines are dramatically reduced.' },
    { q: 'Is prefab as durable as traditional building?', a: 'Yes. Our prefab structures are engineered to the same or higher standards. Factory conditions allow for more precise quality control than on-site building.' },
    { q: 'Can prefab structures be customized?', a: 'Absolutely. We offer full customization of floor plans, dimensions, finishes, and features. Our modular approach accommodates almost any design requirement.' },
    { q: 'What is the typical cost vs traditional construction?', a: 'Prefab typically costs 20–30% less due to reduced labor, material waste, and construction time.' },
];

const PrefabServices = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Prefab Construction Services | Modular, Steel Frame & Container | LIVINTINFRA"
                description="Complete prefab construction services: modular homes, steel frame structures, container conversions, portable offices, and warehouses. Fast, quality, cost-effective."
                keywords="prefab services, modular home construction, steel frame structures, container conversion, portable offices, prefab warehouse"
                url="/prefab/services"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">What We Build</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Prefab<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                Fast, cost-effective prefabricated building solutions — from modular homes to industrial warehouses.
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
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Prefab</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Ready to Build<br />Smarter?</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and discover how prefab construction can save you time and money.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/prefab/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/prefab/projects" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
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
                                    <Link to="/prefab/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/prefab/projects" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">ALL PROJECTS</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PrefabServices;
