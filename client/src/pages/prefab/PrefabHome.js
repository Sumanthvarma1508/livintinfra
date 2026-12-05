import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Modular Homes',
        description: 'Factory-built modular homes delivered and assembled on-site in record time.',
        features: ['Custom Floor Plans', 'Factory Precision Build', 'On-Site Assembly', 'Full Interior Fit-Out'],
        details: 'Our modular homes are precision-engineered in our factory and assembled on-site. This approach reduces construction time by up to 50% while maintaining the highest quality standards.',
        benefits: ['50% faster delivery', 'Consistent quality', 'Cost-effective', 'Minimal site disruption'],
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    },
    {
        title: 'Steel Frame Structures',
        description: 'Durable steel frame buildings for residential, commercial, and industrial use.',
        features: ['Custom Steel Fabrication', 'Fast Erection', 'Long-Span Structures', 'Corrosion Protection'],
        details: 'Our steel frame structures offer unmatched strength and flexibility. Ideal for warehouses, commercial buildings, and large-span structures that need to be built quickly.',
        benefits: ['High strength-to-weight ratio', 'Design flexibility', 'Fast construction', 'Long lifespan'],
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600',
    },
    {
        title: 'Container Conversions',
        description: 'Shipping container transformations into stylish, functional living and working spaces.',
        features: ['Structural Modifications', 'Insulation & Cladding', 'Electrical & Plumbing', 'Custom Interiors'],
        details: 'We transform standard shipping containers into stunning homes, offices, cafes, and pop-up spaces. Each conversion is fully customized to your requirements.',
        benefits: ['Eco-friendly', 'Highly durable', 'Unique aesthetic', 'Relocatable'],
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600',
    },
    {
        title: 'Portable Site Offices',
        description: 'Ready-to-use portable offices for construction sites and temporary workspaces.',
        features: ['Quick Deployment', 'Fully Furnished Options', 'Electrical & AC', 'Stackable Units'],
        details: 'Our portable site offices are ready to deploy within days. Fully equipped with electrical, air conditioning, and optional furnishings for immediate use.',
        benefits: ['Rapid deployment', 'Cost-effective', 'Relocatable', 'Fully equipped'],
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600',
    },
    {
        title: 'Prefab Warehouses',
        description: 'Large-span prefabricated warehouse structures built fast and to specification.',
        features: ['Clear-Span Design', 'Custom Dimensions', 'Loading Dock Integration', 'Mezzanine Options'],
        details: 'Our prefab warehouses are engineered for maximum usable space. Clear-span designs eliminate internal columns, and our fast-track construction minimizes business disruption.',
        benefits: ['Maximum floor space', 'Fast construction', 'Scalable design', 'Cost-efficient'],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600',
    },
    {
        title: 'Prefab Consultation',
        description: 'Expert advice on the best prefab solution for your project and budget.',
        features: ['Needs Assessment', 'Solution Design', 'Cost Estimation', 'Timeline Planning'],
        details: 'Not sure which prefab solution is right for you? Our experts will assess your needs, design the optimal solution, and provide a detailed cost and timeline estimate.',
        benefits: ['Expert guidance', 'Informed decisions', 'Cost clarity', 'Risk reduction'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    },
];

const stats = [
    { value: 30, suffix: '+', label: 'Builds Completed' },
    { value: 50, suffix: '%', label: 'Faster Build' },
    { value: 100, suffix: '%', label: 'Quality Assured' },
    { value: 15, suffix: ' Days', label: 'Avg. Delivery' },
];

const steps = [
    { num: '01', title: 'Consultation', desc: 'We assess your needs, site conditions, and budget to recommend the best prefab solution.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Design & Engineering', desc: 'Our engineers design your structure with precision, optimized for your site and requirements.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '03', title: 'Factory Fabrication', desc: 'Components are precision-manufactured in our factory under controlled conditions.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600' },
    { num: '04', title: 'Quality Control', desc: 'Every component is inspected and tested before leaving the factory.', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600' },
    { num: '05', title: 'Site Assembly', desc: 'Our team assembles your structure on-site with speed and precision.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
    { num: '06', title: 'Handover', desc: 'Final inspection, documentation, and handover of your completed structure.', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600' },
];

const testimonials = [
    { name: 'Ramesh Gupta', role: 'Factory Owner', text: 'Our prefab warehouse was up and running in just 3 weeks. The quality is exceptional and the cost savings compared to traditional construction were significant.', avatar: 'RG' },
    { name: 'Deepa Krishnan', role: 'Homeowner', text: 'Our modular home was delivered exactly as promised. The build quality is outstanding and we moved in 6 weeks after signing. Incredible experience.', avatar: 'DK' },
    { name: 'Arjun Mehta', role: 'Site Manager', text: 'The portable offices they supplied for our construction site were perfect. Quick to set up, comfortable, and exactly what we needed.', avatar: 'AM' },
    { name: 'Sunita Rao', role: 'Café Owner', text: 'Our container café conversion is a showstopper. Customers love the unique look and the build quality is superb. Highly recommend LIVINTINFRA.', avatar: 'SR' },
];

const faqs = [
    { q: 'How much faster is prefab construction vs traditional?', a: 'Prefab construction is typically 40–60% faster than traditional construction. Since components are manufactured in parallel with site preparation, overall project timelines are dramatically reduced.' },
    { q: 'Is prefab construction as durable as traditional building?', a: 'Yes. Our prefab structures are engineered to the same or higher standards as traditional construction. Factory conditions allow for more precise quality control than on-site building.' },
    { q: 'Can prefab structures be customized?', a: 'Absolutely. We offer full customization of floor plans, dimensions, finishes, and features. Our modular approach means we can accommodate almost any design requirement.' },
    { q: 'What is the typical cost compared to traditional construction?', a: 'Prefab construction typically costs 20–30% less than traditional construction due to reduced labor, material waste, and construction time.' },
    { q: 'Can prefab buildings be relocated?', a: 'Many of our prefab structures, particularly container conversions and portable offices, are designed to be relocatable. Modular homes can also be disassembled and moved if required.' },
];

function AnimatedCounter({ value, suffix }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const motionVal = useMotionValue(0);
    const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
    const [display, setDisplay] = useState(0);
    useEffect(() => { if (inView) motionVal.set(value); }, [inView, motionVal, value]);
    useEffect(() => spring.on('change', (v) => setDisplay(Math.round(v))), [spring]);
    return <span ref={ref}>{display}{suffix}</span>;
}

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
                    <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                        <p className="pb-5 text-gray-400 text-sm sm:text-base leading-relaxed">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const PrefabHome = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Prefab Construction | Modular Homes & Steel Structures | LIVINTINFRA"
                description="Fast, cost-effective prefabricated building solutions in Mumbai. Modular homes, steel frame structures, container conversions, portable offices, and prefab warehouses."
                keywords="prefab construction, modular homes, steel frame structures, container conversions, portable offices, prefab warehouses, Mumbai"
                url="/prefab"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-green-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-green-500 border-opacity-60 text-green-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                                Prefab & Modular Construction
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Build Smarter,
                                <span className="block text-red-400">Build Faster</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Fast, cost-effective prefabricated building solutions — from modular homes to industrial warehouses. Delivered in half the time.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/prefab/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/prefab/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
                                    VIEW PROJECTS
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* STATS */}
                <section className="bg-red-600 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((stat, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                                    <div className="text-4xl sm:text-5xl font-black text-black leading-none mb-1">
                                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-black text-sm font-semibold tracking-wide uppercase opacity-70">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SERVICES GRID */}
                <section className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Build</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Prefab<br />Solutions</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-green-400 bg-black bg-opacity-60 px-3 py-1">Prefab</span>
                                            </div>
                                        </div>
                                        <div className="p-6 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-400 transition-colors">{service.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {service.features.slice(0, 3).map((f) => (
                                                    <span key={f} className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5">{f}</span>
                                                ))}
                                            </div>
                                            <span className="text-red-400 text-xs font-bold tracking-widest uppercase">LEARN MORE →</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* PROCESS */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">How We Work</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our 6-Step<br />Build Process</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {steps.map((step, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="group relative overflow-hidden">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={step.img} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                                        <div className="absolute inset-0 bg-black bg-opacity-50" />
                                        <span className="absolute top-4 left-4 text-5xl font-black text-white opacity-20 leading-none select-none">{step.num}</span>
                                    </div>
                                    <div className="p-5 bg-neutral-900 border border-white border-opacity-5">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-red-400 text-xs font-bold tracking-widest">{step.num}</span>
                                            <h3 className="text-white font-bold text-base">{step.title}</h3>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS */}
                <section className="py-24 bg-black overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Client Stories</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">What Our Clients Say</h2>
                        </motion.div>
                        <div className="relative max-w-3xl mx-auto">
                            <AnimatePresence mode="wait">
                                <motion.div key={activeTestimonial} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} className="text-center">
                                    <div className="text-red-400 text-5xl font-black leading-none mb-6">"</div>
                                    <p className="text-white text-xl sm:text-2xl font-light leading-relaxed mb-8">{testimonials[activeTestimonial].text}</p>
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="w-12 h-12 bg-red-600 flex items-center justify-center text-white font-black text-sm">{testimonials[activeTestimonial].avatar}</div>
                                        <div className="text-left">
                                            <div className="text-white font-bold">{testimonials[activeTestimonial].name}</div>
                                            <div className="text-gray-400 text-sm">{testimonials[activeTestimonial].role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                            <div className="flex justify-center gap-2 mt-10">
                                {testimonials.map((_, i) => (
                                    <button key={i} onClick={() => setActiveTestimonial(i)} className={`transition-all duration-300 rounded-full ${i === activeTestimonial ? 'w-8 h-2 bg-red-600' : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'}`} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Frequently Asked</h2>
                        </motion.div>
                        <div>{faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}</div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-green-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Build<br />Smarter?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and discover how prefab construction can save you time and money.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/prefab/contact" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/prefab/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW OUR PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Prefab Division.</span>
                        <div className="flex gap-6">
                            <Link to="/prefab/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/prefab/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/prefab/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
                        </div>
                    </div>
                </div>

            </div>

            {/* SERVICE MODAL */}
            <AnimatePresence>
                {selectedService && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setSelectedService(null)}>
                        <motion.div initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ type: 'spring', damping: 30 }} className="bg-neutral-900 border border-white border-opacity-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                            <div className="relative h-48 sm:h-56 overflow-hidden">
                                <img src={selectedService.image} alt={selectedService.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                <button onClick={() => setSelectedService(null)} className="absolute top-4 right-4 bg-black bg-opacity-60 p-2 text-white hover:text-red-400 transition-colors">✕</button>
                                <h2 className="absolute bottom-4 left-6 text-xl font-black text-white">{selectedService.title}</h2>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">{selectedService.details}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Offer</h4>
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-green-400">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/prefab/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/prefab/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PrefabHome;
