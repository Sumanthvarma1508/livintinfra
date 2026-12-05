import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Foundation Engineering',
        description: 'Deep foundation systems and structural engineering for lasting stability.',
        features: ['Deep Foundation Systems', 'Soil Analysis & Testing', 'Structural Engineering', 'Ground Improvement'],
        details: 'Our foundation engineering services provide comprehensive solutions for deep foundation systems, soil analysis, and structural engineering. We ensure lasting stability through advanced techniques including pile foundations, raft foundations, and ground improvement methods.',
        benefits: ['Enhanced structural stability', 'Long-term durability', 'Cost-effective solutions', 'Expert engineering team'],
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600',
    },
    {
        title: 'Steel & Concrete',
        description: 'Advanced structural solutions with precision engineering and quality materials.',
        features: ['Steel Structure Fabrication', 'Concrete Pouring & Finishing', 'Reinforcement Installation', 'Quality Testing'],
        details: 'We specialize in steel and concrete construction using high-grade materials and precision engineering. Our services include steel structure fabrication, concrete pouring, reinforcement installation, and quality testing.',
        benefits: ['Superior strength & durability', 'Precision engineering', 'International standards', 'Quality assurance'],
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600',
    },
    {
        title: 'Modern Architecture',
        description: 'Contemporary design meets functional excellence in every project.',
        features: ['Contemporary Design', 'Sustainable Architecture', '3D Visualization', 'Space Planning'],
        details: 'Our modern architecture services blend contemporary design with functional excellence. We create innovative spaces that are aesthetically pleasing, environmentally sustainable, and highly functional.',
        benefits: ['Innovative design solutions', 'Sustainable practices', 'Enhanced functionality', 'Future-ready spaces'],
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600',
    },
    {
        title: 'Project Planning',
        description: 'Strategic planning and consulting for large-scale infrastructure projects.',
        features: ['Feasibility Studies', 'Risk Assessment', 'Resource Planning', 'Compliance Management'],
        details: 'Strategic planning and consulting for large-scale infrastructure projects with comprehensive risk management and regulatory compliance.',
        benefits: ['Clear project roadmap', 'Risk mitigation', 'Regulatory compliance', 'Optimized resources'],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600',
    },
    {
        title: 'Glazing Work',
        description: 'Professional glass installation and facade solutions for modern buildings.',
        features: ['Curtain Wall Systems', 'Structural Glazing', 'Skylight Installation', 'Energy-Efficient Glass'],
        details: 'Our glazing work services provide cutting-edge glass installation and facade solutions for modern buildings. We specialize in curtain wall systems, structural glazing, and energy-efficient glass solutions.',
        benefits: ['Enhanced natural lighting', 'Energy efficiency', 'Modern aesthetic', 'Weather-resistant'],
        image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600',
    },
    {
        title: 'Infrastructure Maintenance',
        description: 'Comprehensive maintenance and renovation services for existing infrastructure.',
        features: ['Preventive Maintenance', 'Structural Repairs', 'Safety Inspections', 'Emergency Response'],
        details: 'Comprehensive maintenance and renovation services to extend the life of existing infrastructure with preventive programs and emergency response capabilities.',
        benefits: ['Extended asset life', 'Reduced downtime', 'Safety compliance', 'Cost savings'],
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600',
    },
];

const stats = [
    { value: 50, suffix: '+', label: 'Projects Completed' },
    { value: 2, suffix: '+', label: 'Years Experience' },
    { value: 100, suffix: '%', label: 'Quality Assured' },
    { value: 24, suffix: '/7', label: 'Support' },
];

const steps = [
    { num: '01', title: 'Discovery Call', desc: 'We understand your vision, goals, and budget in a free 30-minute consultation.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Site Assessment', desc: 'Our team visits your site to evaluate conditions and take precise measurements.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600' },
    { num: '03', title: 'Design & Planning', desc: 'We craft detailed blueprints, 3D renders, and a comprehensive project plan.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '04', title: 'Material Sourcing', desc: 'Premium materials are sourced and quality-checked before any work begins.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
    { num: '05', title: 'Execution', desc: 'Our skilled team executes the project with precision, on time and on budget.', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600' },
    { num: '06', title: 'Handover', desc: 'Final walkthrough, snag-fixing, and a complete handover with warranty documentation.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600' },
];

const testimonials = [
    { name: 'Rajesh Kumar', role: 'Property Developer', text: 'LIVINTINFRA delivered our commercial complex 2 weeks ahead of schedule. The quality is outstanding and the team was professional throughout.', avatar: 'RK' },
    { name: 'Anil Reddy', role: 'Business Owner', text: 'The foundation work they did for our warehouse was exceptional. Solid engineering and transparent communication at every step.', avatar: 'AR' },
    { name: 'Suresh Patel', role: 'Project Manager', text: 'Their project planning team saved us significant costs through smart resource allocation. Highly recommend for large-scale builds.', avatar: 'SP' },
    { name: 'Vikram Singh', role: 'Real Estate Developer', text: 'The glazing work on our commercial tower is stunning. Clients always comment on the facade. Best decision we made.', avatar: 'VS' },
];

const faqs = [
    { q: 'How long does a typical infrastructure project take?', a: 'Infrastructure project timelines vary by scope. Foundation work typically takes 4–8 weeks, while full construction projects range from 3–18 months. We provide a detailed timeline during the planning phase.' },
    { q: 'Do you handle permits and approvals?', a: 'Yes, we manage all necessary permits, approvals, and regulatory compliance on your behalf, ensuring a hassle-free experience.' },
    { q: 'What is your payment structure?', a: 'We work on a milestone-based payment structure: 30% on signing, 40% at mid-project, and 30% on completion. Custom arrangements are available.' },
    { q: 'Do you offer post-completion warranty?', a: 'All our projects come with a minimum 1-year structural warranty and service support. Specific warranties vary by service type.' },
    { q: 'Can you handle both residential and commercial projects?', a: 'Absolutely. We have extensive experience across residential, commercial, and industrial infrastructure projects of all scales.' },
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

const InfraHome = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Infrastructure Services | Construction & Civil Engineering | LIVINTINFRA"
                description="Expert infrastructure services in Mumbai. Construction management, civil engineering, foundation work, steel & concrete, glazing work, project planning."
                keywords="infrastructure services, construction management, civil engineering, foundation engineering, steel concrete work, glazing work, Mumbai"
                url="/infrastructure"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-blue-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-blue-500 border-opacity-60 text-blue-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                                Infrastructure & Construction
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Build Your Vision
                                <span className="block text-red-400">From Foundation</span>
                                to Finish
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Comprehensive construction and infrastructure services from concept to completion. We build strong foundations and deliver exceptional results.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/infrastructure/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/infrastructure/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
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
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Do</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Infrastructure<br />Services</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-blue-400 bg-black bg-opacity-60 px-3 py-1">Infrastructure</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our 6-Step<br />Process</h2>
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
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Build<br />Something Great?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let our experts plan your project from foundation to finish.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/infrastructure/contact" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/infrastructure/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW OUR PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Infrastructure Division.</span>
                        <div className="flex gap-6">
                            <Link to="/infrastructure/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/infrastructure/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/infrastructure/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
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
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-blue-400">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/infrastructure/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/infrastructure/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default InfraHome;
