import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../components/SEO';

const services = [
    {
        title: 'Modular Kitchen',
        description: 'Custom modular kitchens designed for functionality and elegance.',
        features: ['Custom Cabinetry', 'Countertop Installation', 'Appliance Integration', 'Storage Solutions'],
        details: 'Our modular kitchen designs combine aesthetics with functionality. We create custom cabinetry, install premium countertops, and integrate appliances seamlessly for a kitchen that works as beautifully as it looks.',
        benefits: ['Maximized storage', 'Premium finishes', 'Ergonomic design', 'Easy maintenance'],
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
    },
    {
        title: 'Bedroom Design',
        description: 'Serene bedroom spaces crafted for rest, comfort, and personal style.',
        features: ['Custom Wardrobes', 'Bed & Headboard Design', 'Lighting Planning', 'Soft Furnishings'],
        details: 'We design bedrooms that are personal sanctuaries. From custom wardrobes to bespoke headboards and ambient lighting, every element is curated to create a space that feels uniquely yours.',
        benefits: ['Personalized aesthetic', 'Optimized storage', 'Relaxing ambiance', 'Quality materials'],
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600',
    },
    {
        title: 'Office Interiors',
        description: 'Productive and inspiring workspaces for modern businesses.',
        features: ['Workstation Planning', 'Meeting Room Design', 'Acoustic Solutions', 'Brand Integration'],
        details: 'We design offices that boost productivity and reflect your brand identity. From open-plan workstations to private meeting rooms, we create environments where teams thrive.',
        benefits: ['Improved productivity', 'Brand alignment', 'Ergonomic comfort', 'Flexible layouts'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600',
    },
    {
        title: 'Living Room',
        description: 'Stunning living spaces that balance comfort with contemporary style.',
        features: ['Furniture Selection', 'Feature Wall Design', 'Lighting Design', 'Colour Consultation'],
        details: 'Our living room designs create spaces for living, entertaining, and relaxing. We balance aesthetics with comfort through thoughtful furniture selection, feature walls, and layered lighting.',
        benefits: ['Welcoming atmosphere', 'Functional layout', 'Timeless design', 'Premium materials'],
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600',
    },
    {
        title: 'Home Renovation',
        description: 'Complete home transformations from concept to completion.',
        features: ['Full Home Makeover', 'Structural Changes', 'Flooring & Tiling', 'Paint & Finishes'],
        details: 'We handle complete home renovations, transforming outdated spaces into modern, functional homes. From structural changes to final finishes, we manage every detail.',
        benefits: ['Increased property value', 'Modern functionality', 'Cohesive design', 'Expert project management'],
        image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600',
    },
    {
        title: 'Design Consultation',
        description: 'Expert design advice to help you make the right choices for your space.',
        features: ['Space Planning', 'Material Selection', 'Colour Schemes', 'Budget Planning'],
        details: 'Our design consultation service gives you access to expert advice without committing to a full project. We help you plan your space, select materials, and create a vision for your home.',
        benefits: ['Expert guidance', 'Cost savings', 'Clear vision', 'Informed decisions'],
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600',
    },
];

const stats = [
    { value: 50, suffix: '+', label: 'Projects Completed' },
    { value: 98, suffix: '%', label: 'Satisfaction Rate' },
    { value: 13, suffix: '', label: 'Services Offered' },
    { value: 2, suffix: '+', label: 'Years Experience' },
];

const steps = [
    { num: '01', title: 'Discovery Call', desc: 'We understand your style, needs, and budget in a free 30-minute consultation.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Site Visit', desc: 'Our designers visit your space to take measurements and assess possibilities.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600' },
    { num: '03', title: '3D Design', desc: 'We create detailed 3D renders so you can visualize your space before work begins.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '04', title: 'Material Selection', desc: 'Premium materials, finishes, and furnishings are selected and approved by you.', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600' },
    { num: '05', title: 'Execution', desc: 'Our skilled craftsmen bring the design to life with precision and care.', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600' },
    { num: '06', title: 'Handover', desc: 'Final walkthrough, styling, and handover of your transformed space.', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600' },
];

const testimonials = [
    { name: 'Priya Sharma', role: 'Homeowner', text: 'Our villa interior is absolutely stunning. They understood our vision perfectly and the attention to detail is remarkable. Every room feels like a magazine spread.', avatar: 'PS' },
    { name: 'Kavitha Reddy', role: 'Interior Enthusiast', text: 'The modular kitchen they designed for us is a dream. Functional, beautiful, and exactly what we wanted. The team was professional and delivered on time.', avatar: 'KR' },
    { name: 'Suresh Nair', role: 'Business Owner', text: 'Our office transformation was incredible. The team understood our brand and created a workspace that impresses every client who walks in.', avatar: 'SN' },
    { name: 'Ananya Patel', role: 'Homeowner', text: 'From the first consultation to the final handover, the experience was seamless. Our home renovation exceeded every expectation we had.', avatar: 'AP' },
];

const faqs = [
    { q: 'How long does an interior design project take?', a: 'A standard interior fit-out takes 4–8 weeks depending on scope. A full home renovation can take 3–6 months. We provide a detailed timeline during the planning phase.' },
    { q: 'Do you provide 3D visualizations before starting?', a: 'Yes, we create detailed 3D renders of every space so you can see exactly how your home will look before any work begins.' },
    { q: 'Can you work within my budget?', a: 'Absolutely. We offer solutions across all budget ranges. During the discovery call, we align on budget and design the best possible outcome within your constraints.' },
    { q: 'Do you handle procurement of materials and furniture?', a: 'Yes, we manage the entire procurement process — from sourcing materials to furniture delivery — so you have a completely hassle-free experience.' },
    { q: 'What warranty do you offer on your work?', a: 'All our interior projects come with a 1-year warranty on workmanship. Specific product warranties from manufacturers are passed on to you.' },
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

const Home = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Interior Design Services | Modular Kitchens & Home Interiors | LIVINTINFRA"
                description="Premium interior design services in Mumbai. Modular kitchens, bedroom design, office interiors, living rooms, and complete home renovations."
                keywords="interior design, modular kitchen, bedroom design, office interiors, home renovation, living room design, Mumbai"
                url="/interior"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-teal-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-teal-500 border-opacity-60 text-teal-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
                                Interior Design & Fit-Out
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Transform Your Space
                                <span className="block text-red-400">Into Something</span>
                                Extraordinary
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Premium interior design and fit-out services for homes, offices, and commercial spaces. We turn your vision into reality.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/interior/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/interior/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Interior<br />Design Services</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-teal-400 bg-black bg-opacity-60 px-3 py-1">Interior Design</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our 6-Step<br />Design Process</h2>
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
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-teal-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Transform<br />Your Space?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free design consultation and let our experts create the home of your dreams.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/interior/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/interior/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Interior Design Division.</span>
                        <div className="flex gap-6">
                            <Link to="/interior/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/interior/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/interior/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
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
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-teal-400">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/interior/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/interior/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Home;
