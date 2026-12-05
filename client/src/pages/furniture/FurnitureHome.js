import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Living Room Furniture',
        description: 'Bespoke sofas, coffee tables, entertainment units, and accent pieces for your living space.',
        features: ['Custom Sofas & Sectionals', 'Coffee & Side Tables', 'Entertainment Units', 'Accent Chairs'],
        details: 'Our living room furniture is crafted to order, combining comfort with style. From plush custom sofas to statement coffee tables, every piece is designed to elevate your living space.',
        benefits: ['Perfect fit for your space', 'Premium materials', 'Unique design', 'Long-lasting quality'],
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
    },
    {
        title: 'Bedroom Furniture',
        description: 'Custom beds, wardrobes, dressers, and bedside tables crafted for your bedroom.',
        features: ['Custom Bed Frames', 'Built-in Wardrobes', 'Dressers & Vanities', 'Bedside Tables'],
        details: 'We craft bedroom furniture that transforms your room into a personal sanctuary. Custom bed frames, built-in wardrobes, and matching pieces designed to work together perfectly.',
        benefits: ['Maximized storage', 'Cohesive design', 'Premium craftsmanship', 'Perfect dimensions'],
        image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600',
    },
    {
        title: 'Office & Study Furniture',
        description: 'Ergonomic and stylish office furniture for home offices and corporate spaces.',
        features: ['Custom Desks', 'Ergonomic Chairs', 'Bookcase & Shelving', 'Filing & Storage'],
        details: 'Our office furniture combines ergonomics with aesthetics. Custom desks, bookshelves, and storage solutions designed to maximize productivity and look great doing it.',
        benefits: ['Ergonomic design', 'Productivity boost', 'Professional aesthetic', 'Smart storage'],
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600',
    },
    {
        title: 'Dining Room Furniture',
        description: 'Handcrafted dining tables, chairs, and sideboards for memorable meals.',
        features: ['Dining Tables', 'Custom Chairs', 'Sideboards & Buffets', 'Bar Units'],
        details: 'Our dining furniture is built for gathering. Handcrafted dining tables in a range of sizes and materials, paired with custom chairs and sideboards to complete the room.',
        benefits: ['Handcrafted quality', 'Durable materials', 'Custom sizing', 'Timeless design'],
        image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600',
    },
    {
        title: 'Commercial Furniture',
        description: 'Durable, stylish furniture solutions for restaurants, hotels, and offices.',
        features: ['Restaurant Seating', 'Hotel Room Furniture', 'Reception Desks', 'Lounge Furniture'],
        details: 'We supply commercial-grade furniture for hospitality and corporate clients. Built to withstand heavy use while maintaining a premium aesthetic that impresses guests and clients.',
        benefits: ['Commercial durability', 'Bulk pricing', 'Consistent quality', 'Custom branding'],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600',
    },
    {
        title: 'Furniture Design Consultation',
        description: 'Expert furniture design advice to help you create the perfect interior.',
        features: ['Space Planning', 'Material Selection', 'Style Consultation', 'Budget Planning'],
        details: 'Our furniture design consultation helps you make the right choices for your space. We assess your room, understand your style, and recommend the perfect furniture solutions within your budget.',
        benefits: ['Expert guidance', 'Cohesive design', 'Budget clarity', 'Informed decisions'],
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    },
];

const stats = [
    { value: 100, suffix: '+', label: 'Pieces Crafted' },
    { value: 15, suffix: '+', label: 'Wood Types' },
    { value: 100, suffix: '%', label: 'Handcrafted' },
    { value: 6, suffix: '', label: 'Categories' },
];

const steps = [
    { num: '01', title: 'Design Brief', desc: 'We understand your style, space dimensions, and material preferences.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Design Proposal', desc: 'Our designers create detailed drawings and 3D renders of your furniture.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '03', title: 'Material Selection', desc: 'We select the finest woods, fabrics, and hardware for your pieces.', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600' },
    { num: '04', title: 'Crafting', desc: 'Our master craftsmen build your furniture with precision and care.', img: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600' },
    { num: '05', title: 'Finishing', desc: 'Each piece is finished, polished, and quality-checked to perfection.', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600' },
    { num: '06', title: 'Delivery & Install', desc: 'We deliver and install your furniture, ensuring everything is perfect.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600' },
];

const testimonials = [
    { name: 'Kavitha Reddy', role: 'Homeowner', text: 'The custom wardrobe they built for our bedroom is absolutely stunning. The craftsmanship is exceptional and it fits the space perfectly. Worth every rupee.', avatar: 'KR' },
    { name: 'Suresh Nair', role: 'Restaurant Owner', text: 'We furnished our entire restaurant with LIVINTINFRA furniture. The quality is outstanding and our guests always compliment the interiors. Highly recommend.', avatar: 'SN' },
    { name: 'Ananya Patel', role: 'Homeowner', text: 'Our custom dining table is the centerpiece of our home. The craftsmanship is incredible and the team was a pleasure to work with from start to finish.', avatar: 'AP' },
    { name: 'Vikram Sharma', role: 'Office Manager', text: 'The office furniture they designed for us is both beautiful and functional. Our team loves the new workspace and productivity has noticeably improved.', avatar: 'VS' },
];

const faqs = [
    { q: 'How long does custom furniture take to make?', a: 'Custom furniture typically takes 3–6 weeks depending on complexity and materials. We provide a precise timeline after the design is approved.' },
    { q: 'What wood types do you work with?', a: 'We work with over 15 wood types including teak, sheesham, oak, walnut, mango wood, and engineered wood. We recommend the best material based on your use case and budget.' },
    { q: 'Can you match existing furniture in my home?', a: 'Yes. We can match existing furniture styles, finishes, and materials to ensure new pieces integrate seamlessly with your existing interior.' },
    { q: 'Do you offer upholstery services?', a: 'Absolutely. We offer a wide range of upholstery options including fabric, leather, and faux leather in hundreds of colors and textures.' },
    { q: 'What warranty do you offer on furniture?', a: 'All our furniture comes with a 2-year warranty on craftsmanship. We also offer repair and refinishing services to keep your furniture looking its best for years.' },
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

const FurnitureHome = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="Custom Furniture | Bespoke Handcrafted Furniture | LIVINTINFRA Mumbai"
                description="Bespoke custom furniture crafted to order in Mumbai. Living room, bedroom, office, dining, and commercial furniture. Handcrafted with premium materials."
                keywords="custom furniture, bespoke furniture, handcrafted furniture, living room furniture, bedroom furniture, office furniture, dining furniture, Mumbai"
                url="/furniture"
            />
            <div className="bg-black min-h-screen pt-12 sm:pt-14">

                {/* Accent line */}
                <div className="h-1 w-full bg-amber-500" />

                {/* HERO */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-amber-500 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
                                Bespoke Custom Furniture
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                Furniture That
                                <span className="block text-red-400">Tells Your Story</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                Bespoke furniture crafted to order for homes, offices, and commercial spaces. Every piece tells a story of quality and craftsmanship.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/furniture/services" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">
                                    OUR SERVICES
                                </Link>
                                <Link to="/furniture/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">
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
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Craft</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Furniture<br />Collections</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                                    <div className="group block relative overflow-hidden bg-black cursor-pointer" onClick={() => setSelectedService(service)}>
                                        <div className="relative h-56 overflow-hidden">
                                            <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-400 bg-black bg-opacity-60 px-3 py-1">Furniture</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our 6-Step<br />Craft Process</h2>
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
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-4">Start Today</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">Ready to Furnish<br />Your Story?</h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let our craftsmen create furniture that is uniquely yours.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/furniture/contact" className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide hover:bg-red-500 transition-colors">GET FREE CONSULTATION</Link>
                                <Link to="/furniture/projects" className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide hover:bg-white hover:bg-opacity-10 transition-colors">VIEW OUR PROJECTS</Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* FOOTER STRIP */}
                <div className="bg-neutral-950 border-t border-white border-opacity-10 py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <span className="text-gray-500 text-sm">© 2024 LIVINTINFRA. Furniture Division.</span>
                        <div className="flex gap-6">
                            <Link to="/furniture/services" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Services</Link>
                            <Link to="/furniture/projects" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Projects</Link>
                            <Link to="/furniture/contact" className="text-gray-500 hover:text-red-400 text-xs font-bold tracking-widest uppercase transition-colors">Contact</Link>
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
                                        <ul className="space-y-2">{selectedService.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-amber-500">→</span>{f}</li>)}</ul>
                                    </div>
                                    <div>
                                        <h4 className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Key Benefits</h4>
                                        <ul className="space-y-2">{selectedService.benefits.map((b, i) => <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><span className="text-red-400">✓</span>{b}</li>)}</ul>
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <Link to="/furniture/contact" onClick={() => setSelectedService(null)} className="flex-1 py-3 bg-red-600 text-black font-bold text-center text-sm tracking-wide hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/furniture/services" onClick={() => setSelectedService(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-wide hover:bg-white hover:bg-opacity-5 transition-colors">ALL SERVICES</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FurnitureHome;
