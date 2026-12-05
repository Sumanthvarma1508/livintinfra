import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Construction Management',
        description: 'End-to-end project oversight from planning to completion with expert supervision and quality control.',
        features: ['Project Planning & Scheduling', 'Quality Control & Assurance', 'Budget Management', 'Timeline Optimization'],
        details: 'Our construction management services provide comprehensive project oversight, ensuring timely delivery within budget. We coordinate all aspects of construction using advanced project management systems, real-time monitoring, and experienced professionals from initial planning through final handover.',
        benefits: ['Reduced project costs by 15–20%', 'On-time delivery guarantee', '24/7 project monitoring', 'Expert team coordination', 'Risk mitigation strategies'],
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    },
    {
        title: 'Civil Engineering',
        description: 'Expert engineering solutions for infrastructure development with innovative design and sustainable practices.',
        features: ['Structural Design & Analysis', 'Road & Highway Construction', 'Bridge Engineering', 'Site Development'],
        details: 'Our civil engineering team delivers innovative infrastructure solutions. From structural design and analysis to road construction and bridge engineering, we apply rigorous engineering principles and sustainable practices to every project.',
        benefits: ['Innovative design solutions', 'Sustainable engineering', 'Regulatory compliance', 'Long-term durability'],
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80',
    },
    {
        title: 'Project Planning & Consulting',
        description: 'Strategic planning and consulting for large-scale infrastructure projects with comprehensive risk management.',
        features: ['Feasibility Studies', 'Risk Assessment & Mitigation', 'Resource Planning', 'Compliance Management'],
        details: 'Strategic planning and consulting for large-scale infrastructure projects. We conduct thorough feasibility studies, risk assessments, and resource planning to ensure your project is set up for success from day one.',
        benefits: ['Clear project roadmap', 'Risk mitigation', 'Regulatory compliance', 'Optimized resources'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    },
    {
        title: 'Foundation & Excavation',
        description: 'Deep foundation systems and precision excavation services for stable and durable construction.',
        features: ['Deep Foundation Systems', 'Precision Excavation', 'Soil Analysis & Testing', 'Groundwater Management'],
        details: 'Our foundation and excavation services provide the bedrock for lasting structures. We specialize in deep foundation systems, precision excavation, soil analysis, and groundwater management to ensure every build starts on solid ground.',
        benefits: ['Enhanced structural stability', 'Long-term durability', 'Expert soil analysis', 'Cost-effective solutions'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    },
    {
        title: 'Steel & Concrete Work',
        description: 'Advanced structural solutions with high-grade steel and concrete for maximum durability and strength.',
        features: ['Steel Structure Fabrication', 'Concrete Pouring & Finishing', 'Reinforcement Installation', 'Quality Testing'],
        details: 'We specialize in steel and concrete construction using high-grade materials and precision engineering. Our services include steel structure fabrication, concrete pouring, reinforcement installation, and rigorous quality testing to international standards.',
        benefits: ['Superior strength & durability', 'Precision engineering', 'International standards', 'Quality assurance'],
        image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&q=80',
    },
    {
        title: 'Infrastructure Maintenance',
        description: 'Comprehensive maintenance and renovation services to extend the life of existing infrastructure.',
        features: ['Preventive Maintenance', 'Structural Repairs', 'Safety Inspections', 'Emergency Response'],
        details: 'Comprehensive maintenance and renovation services to extend the life of existing infrastructure. Our preventive programs, structural repairs, and emergency response capabilities keep your assets safe, compliant, and operational.',
        benefits: ['Extended asset life', 'Reduced downtime', 'Safety compliance', 'Cost savings'],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    },
    {
        title: 'Glazing Work',
        description: 'Professional glass installation and facade solutions for modern buildings with energy-efficient systems.',
        features: ['Curtain Wall Systems', 'Structural Glazing', 'Skylight Installation', 'Energy-Efficient Glass'],
        details: 'Our glazing work services provide cutting-edge glass installation and facade solutions for modern buildings. We specialize in curtain wall systems, structural glazing, and energy-efficient glass that enhances both aesthetics and functionality.',
        benefits: ['Enhanced natural lighting', 'Energy efficiency', 'Modern aesthetic', 'Weather-resistant'],
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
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
    { q: 'How long does a typical infrastructure project take?', a: 'Timelines vary by scope. Foundation work typically takes 4–8 weeks, while full construction projects range from 3–18 months. We provide a detailed timeline during planning.' },
    { q: 'Do you handle permits and approvals?', a: 'Yes, we manage all necessary permits, approvals, and regulatory compliance on your behalf for a hassle-free experience.' },
    { q: 'What is your payment structure?', a: 'We work on a milestone-based structure: 30% on signing, 40% at mid-project, and 30% on completion. Custom arrangements are available.' },
    { q: 'Do you offer post-completion warranty?', a: 'All projects come with a minimum 1-year structural warranty and service support. Specific warranties vary by service type.' },
];

const InfraServices = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Infrastructure Services | Construction & Civil Engineering | LIVINTINFRA"
                description="Comprehensive infrastructure services in Mumbai: construction management, civil engineering, foundation work, steel & concrete, glazing work, project planning."
                keywords="construction management, civil engineering, foundation engineering, steel concrete work, glazing work, infrastructure maintenance, Mumbai"
                url="/infrastructure/services"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">What We Do</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Infrastructure<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                From foundation to finish — comprehensive construction and infrastructure services delivered with precision and expertise.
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
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Infrastructure</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Ready to Build<br />Something Great?</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let our experts plan your project from foundation to finish.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/infrastructure/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/infrastructure/projects" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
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
                                    <Link to="/infrastructure/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/infrastructure/projects" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">ALL PROJECTS</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default InfraServices;
