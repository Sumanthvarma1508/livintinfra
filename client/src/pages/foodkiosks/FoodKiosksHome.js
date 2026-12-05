import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Street Food Kiosks',
        description: 'Eye-catching street food kiosks built for high-traffic locations and outdoor use.',
        features: ['Weather-Resistant Build', 'Custom Branding', 'Compact Footprint', 'Easy Mobility'],
        details: 'Our street food kiosks are built to withstand outdoor conditions while attracting maximum foot traffic. Fully customized with your branding, they are compact, durable, and designed to sell.',
        benefits: ['High visibility', 'Weather-resistant', 'Brand-forward design', 'Quick setup'],
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600',
    },
    {
        title: 'Mall & Airport Kiosks',
        description: 'Premium kiosk units designed for high-end retail environments and airports.',
        features: ['Premium Finishes', 'Integrated Lighting', 'Display Solutions', 'Security Features'],
        details: 'Our mall and airport kiosks are designed to meet the strict standards of premium retail environments. Sleek, professional, and built to impress in high-footfall locations.',
        benefits: ['Premium aesthetic', 'High-footfall ready', 'Integrated lighting', 'Secure storage'],
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
    },
    {
        title: 'Food Truck Builds',
        description: 'Custom food truck conversions and builds for mobile food businesses.',
        features: ['Full Kitchen Fit-Out', 'Generator Integration', 'Custom Exterior Wrap', 'Health Code Compliant'],
        details: 'We build and convert food trucks from the ground up. Full kitchen fit-outs, generator integration, custom exterior wraps, and full compliance with health and safety codes.',
        benefits: ['Mobile business', 'Full kitchen capability', 'Brand identity', 'Compliance assured'],
        image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600',
    },
    {
        title: 'Café Fit-outs',
        description: 'Complete café interior fit-outs that create the perfect customer experience.',
        features: ['Counter & Bar Design', 'Seating Layout', 'Coffee Station Setup', 'Ambient Lighting'],
        details: 'We design and build complete café fit-outs that balance aesthetics with operational efficiency. From the counter to the seating, every element is designed to enhance the customer experience.',
        benefits: ['Optimized workflow', 'Inviting atmosphere', 'Brand consistency', 'Durable materials'],
        image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600',
    },
    {
        title: 'Kiosk Branding',
        description: 'Complete branding and visual identity solutions for your food kiosk or truck.',
        features: ['Logo & Identity Design', 'Signage & Wraps', 'Menu Board Design', 'Packaging Design'],
        details: 'A great kiosk needs great branding. We provide complete visual identity solutions including logo design, signage, vehicle wraps, menu boards, and packaging to make your brand unforgettable.',
        benefits: ['Strong brand identity', 'Customer recognition', 'Professional appearance', 'Consistent messaging'],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600',
    },
    {
        title: 'Kiosk Consultation',
        description: 'Expert advice on the best kiosk solution for your food business concept.',
        features: ['Concept Development', 'Location Analysis', 'Budget Planning', 'Permit Guidance'],
        details: 'Starting a food business? Our consultation service helps you develop your concept, choose the right kiosk type, analyze locations, and plan your budget for a successful launch.',
        benefits: ['Expert guidance', 'Risk reduction', 'Clear roadmap', 'Informed investment'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    },
];

const stats = [
    { value: 40, suffix: '+', label: 'Kiosks Built' },
    { value: 15, suffix: ' Days', label: 'Avg. Build Time' },
    { value: 100, suffix: '%', label: 'Satisfaction' },
    { value: 3, suffix: '', label: 'Kiosk Types' },
];

const steps = [
    { num: '01', title: 'Concept Brief', desc: 'We understand your food concept, target market, and location requirements.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Design Proposal', desc: 'Our designers create a custom kiosk design tailored to your brand and needs.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '03', title: 'Material Selection', desc: 'We select durable, food-safe materials that match your aesthetic and budget.', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600' },
    { num: '04', title: 'Fabrication', desc: 'Your kiosk is precision-built in our workshop with quality craftsmanship.', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600' },
    { num: '05', title: 'Branding & Fit-Out', desc: 'Branding, signage, and equipment are installed and tested.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600' },
    { num: '06', title: 'Delivery & Setup', desc: 'We deliver, install, and set up your kiosk ready for opening day.', img: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600' },
];

const testimonials = [
    { name: 'Anil Reddy', role: 'Restaurant Owner', text: 'The food kiosk they built for us is a showstopper. Customers always ask about it. Best investment we made for our street food business.', avatar: 'AR' },
    { name: 'Preethi Kumar', role: 'Café Owner', text: 'Our café fit-out is exactly what we envisioned. The team understood our brand perfectly and delivered a space that our customers love.', avatar: 'PK' },
    { name: 'Ravi Shankar', role: 'Food Truck Owner', text: 'The food truck build was exceptional. Every detail was thought through and the kitchen layout is incredibly efficient. Highly recommend.', avatar: 'RS' },
    { name: 'Meena Iyer', role: 'Mall Kiosk Operator', text: 'Our mall kiosk stands out from every other unit in the food court. The premium finish and integrated lighting make it impossible to miss.', avatar: 'MI' },
];

const faqs = [
    { q: 'How long does it take to build a food kiosk?', a: 'A standard food kiosk takes 10–20 days to build depending on complexity. Food truck conversions typically take 3–5 weeks. We provide a precise timeline after the design is approved.' },
    { q: 'Do you handle permits for kiosk placement?', a: 'We provide guidance on permit requirements and can assist with the application process. Final permits are typically the responsibility of the business owner, but we make the process as easy as possible.' },
    { q: 'Can you match my existing brand identity?', a: 'Absolutely. We work with your existing brand guidelines to ensure your kiosk is a perfect extension of your brand identity.' },
    { q: 'What materials do you use for food kiosks?', a: 'We use food-safe, durable materials including stainless steel, marine-grade plywood, and commercial-grade laminates. All materials comply with food safety standards.' },
    { q: 'Do you offer maintenance services after delivery?', a: 'Yes, we offer ongoing maintenance and repair services for all kiosks we build. We also provide a warranty on all our work.' },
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

const FoodKiosksHome = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Food Kiosks & Food Truck Builds | LIVINTINFRA Mumbai"
                description="Custom food kiosks, food truck builds, and café fit-outs in Mumbai. Street food kiosks, mall kiosks, airport kiosks, and complete kiosk branding solutions."
                keywords="food kiosks, food truck builds, café fit-out, street food kiosk, mall kiosk, airport kiosk, kiosk branding, Mumbai"
                url="/food-kiosks"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-orange-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-orange-500 border-opacity-60 text-orange-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
                                Food Kiosks & F&B Fit-Outs
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Your Food Business,
                                <span className="block text-red-400">Our Craft</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Custom-built food kiosks, food trucks, and café fit-outs for food entrepreneurs. We build the stage for your culinary story.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/food-kiosks/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/food-kiosks/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Food Kiosk<br />Services</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-orange-400 bg-black bg-opacity-60 px-3 py-1">Food Kiosks</span>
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
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-orange-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Launch<br />Your Food Business?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let us build the perfect kiosk for your food concept.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/food-kiosks/contact" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/food-kiosks/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW OUR PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Food Kiosks Division.</span>
                        <div className="flex gap-6">
                            <Link to="/food-kiosks/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/food-kiosks/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/food-kiosks/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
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
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-orange-400">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/food-kiosks/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/food-kiosks/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FoodKiosksHome;
