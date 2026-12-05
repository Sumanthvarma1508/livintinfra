import { Link } from 'react-router-dom';
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import SEO from '../components/SEO';

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
    {
        to: '/infrastructure',
        title: 'Infrastructure',
        subtitle: 'Civil & Construction',
        description: 'Complete construction and civil engineering solutions for residential, commercial, and industrial projects.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
        tags: ['Construction Management', 'Civil Engineering', 'Foundation Work'],
    },
    {
        to: '/interior',
        title: 'Interior Design',
        subtitle: 'Spaces & Fit-Out',
        description: 'Premium interior design and fit-out services for homes, offices, and commercial spaces.',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
        tags: ['Modular Kitchens', 'Bedroom Design', 'Office Interiors'],
    },
    {
        to: '/prefab',
        title: 'Prefab Construction',
        subtitle: 'Modular & Fast',
        description: 'Fast, cost-effective prefabricated building solutions — modular homes to industrial warehouses.',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
        tags: ['Modular Homes', 'Steel Frame', 'Container Conversions'],
    },
    {
        to: '/food-kiosks',
        title: 'Food Kiosks',
        subtitle: 'Retail & F&B',
        description: 'Custom-built food kiosks, food trucks, and café fit-outs for food entrepreneurs.',
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
        tags: ['Street Kiosks', 'Mall Kiosks', 'Food Trucks'],
    },
    {
        to: '/dome-homes',
        title: 'Dome Homes',
        subtitle: 'Geodesic Living',
        description: 'Unique geodesic dome structures for living, glamping resorts, and event spaces.',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        tags: ['Geodesic Domes', 'Glamping Resorts', 'Event Spaces'],
    },
    {
        to: '/furniture',
        title: 'Custom Furniture',
        subtitle: 'Bespoke Craft',
        description: 'Bespoke furniture crafted to order for homes, offices, and commercial spaces.',
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
        tags: ['Living Room', 'Bedroom', 'Commercial'],
    },
];

const stats = [
    { value: 50, suffix: '+', label: 'Projects Delivered' },
    { value: 6, suffix: '', label: 'Service Verticals' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
    { value: 2, suffix: '+', label: 'Years Experience' },
];

const steps = [
    { num: '01', title: 'Discovery Call', desc: 'We understand your vision, goals, and budget in a free 30-minute consultation.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600' },
    { num: '02', title: 'Site Assessment', desc: 'Our team visits your site to evaluate conditions and take precise measurements.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600' },
    { num: '03', title: 'Design & Planning', desc: 'We craft detailed blueprints, 3D renders, and a comprehensive project plan.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
    { num: '04', title: 'Material Sourcing', desc: 'Premium materials are sourced and quality-checked before any work begins.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
    { num: '05', title: 'Execution', desc: 'Our skilled team executes the project with precision, on time and on budget.', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600' },
    { num: '06', title: 'Handover', desc: 'Final walkthrough, snag-fixing, and a complete handover with warranty documentation.', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600' },
];

const projects = [
    { title: 'Skyline Commercial Complex', category: 'Infrastructure', location: 'Hyderabad', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800' },
    { title: 'Luxury Villa Interior', category: 'Interior Design', location: 'Jubilee Hills', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800' },
    { title: 'Geodesic Glamping Resort', category: 'Dome Homes', location: 'Araku Valley', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
];

const testimonials = [
    { name: 'Rajesh Kumar', role: 'Property Developer', text: 'LIVINTINFRA delivered our commercial complex 2 weeks ahead of schedule. The quality is outstanding and the team was professional throughout.', avatar: 'RK' },
    { name: 'Priya Sharma', role: 'Homeowner', text: 'Our villa interior is absolutely stunning. They understood our vision perfectly and the attention to detail is remarkable.', avatar: 'PS' },
    { name: 'Anil Reddy', role: 'Restaurant Owner', text: 'The food kiosk they built for us is a showstopper. Customers always ask about it. Best investment we made.', avatar: 'AR' },
    { name: 'Meera Nair', role: 'Resort Owner', text: 'The dome homes at our glamping resort are breathtaking. Guests love them and bookings have tripled since installation.', avatar: 'MN' },
    { name: 'Suresh Patel', role: 'Office Manager', text: 'Our office fit-out transformed the workspace completely. Employee morale and productivity have both improved significantly.', avatar: 'SP' },
];

const faqs = [
    { q: 'How long does a typical project take?', a: 'Project timelines vary by scope. A standard interior fit-out takes 4–8 weeks, while infrastructure projects range from 3–18 months. We provide a detailed timeline during the planning phase.' },
    { q: 'Do you handle permits and approvals?', a: 'Yes, we manage all necessary permits, approvals, and regulatory compliance on your behalf, ensuring a hassle-free experience.' },
    { q: 'What is your payment structure?', a: 'We typically work on a milestone-based payment structure: 30% on signing, 40% at mid-project, and 30% on completion. Custom arrangements are available.' },
    { q: 'Do you offer post-completion warranty?', a: 'Absolutely. All our projects come with a minimum 1-year structural warranty and service support. Specific warranties vary by service type.' },
    { q: 'Can you work within a tight budget?', a: 'We offer solutions across budget ranges. During the discovery call, we align on budget and design the best possible outcome within your constraints.' },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const motionVal = useMotionValue(0);
    const spring = useSpring(motionVal, { duration: 1800, bounce: 0 });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (inView) motionVal.set(value);
    }, [inView, motionVal, value]);

    useEffect(() => {
        return spring.on('change', (v) => setDisplay(Math.round(v)));
    }, [spring]);

    return (
        <span ref={ref}>
            {display}{suffix}
        </span>
    );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="border-b border-white border-opacity-10">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between py-5 text-left gap-4"
            >
                <span className="text-white font-medium text-base sm:text-lg">{q}</span>
                <span className="text-red-400 text-xl flex-shrink-0">{open ? '−' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="pb-5 text-gray-400 text-sm sm:text-base leading-relaxed">{a}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const ServiceSelection = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);

    // Auto-scroll testimonials
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <SEO
                title="LIVINTINFRA | Infrastructure, Interior Design & More | Mumbai"
                description="Explore all LIVINTINFRA services: Infrastructure, Interior Design, Prefab Construction, Food Kiosks, Dome Homes, and Custom Furniture. Expert solutions in Mumbai."
                keywords="infrastructure, interior design, prefab construction, food kiosks, dome homes, custom furniture, Mumbai"
                ogImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200"
            />

            <div className="bg-black min-h-screen">

                {/* ── HERO ─────────────────────────────────────────────────────── */}
                <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
                    {/* Background image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }}
                    />
                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-70" />
                    {/* Gradient fade to black at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent" />

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-500 border-opacity-50 rounded-full text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />
                                Available for new projects
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-none tracking-tight mb-6">
                                We Build
                                <span className="block text-red-400">Extraordinary</span>
                                Spaces
                            </h1>

                            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
                                From blueprints to beautiful spaces — six specialised services, one trusted partner.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/consultation"
                                    className="px-8 py-4 bg-red-600 text-black font-bold text-sm tracking-wide rounded-none hover:bg-red-500 transition-colors"
                                >
                                    START YOUR PROJECT
                                </Link>
                                <a
                                    href="#services"
                                    className="px-8 py-4 border border-white border-opacity-40 text-white font-bold text-sm tracking-wide rounded-none hover:bg-white hover:bg-opacity-10 transition-colors"
                                >
                                    EXPLORE SERVICES
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── STATS ────────────────────────────────────────────────────── */}
                <section className="bg-red-600 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="text-4xl sm:text-5xl font-black text-black leading-none mb-1">
                                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-black text-opacity-70 text-sm font-semibold tracking-wide uppercase">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── SERVICES GRID ────────────────────────────────────────────── */}
                <section id="services" className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-14"
                        >
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">What We Do</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                                Six Ways We<br />Transform Spaces
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {services.map((service, i) => (
                                <motion.div
                                    key={service.to}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.07 }}
                                >
                                    <Link to={service.to} className="group block relative overflow-hidden bg-black">
                                        {/* Image */}
                                        <div className="relative h-64 overflow-hidden">
                                            <img
                                                src={service.image}
                                                alt={service.title}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-20 transition-all duration-500" />
                                            <div className="absolute top-4 left-4">
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-400 bg-black bg-opacity-60 px-3 py-1">
                                                    {service.subtitle}
                                                </span>
                                            </div>
                                        </div>
                                        {/* Content */}
                                        <div className="p-6 border border-white border-opacity-10 border-t-0">
                                            <h3 className="text-xl font-black text-white mb-2 group-hover:text-red-400 transition-colors">{service.title}</h3>
                                            <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {service.tags.map((tag) => (
                                                    <span key={tag} className="text-xs text-gray-500 border border-gray-700 px-2 py-0.5">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <span className="text-red-400 text-xs font-bold tracking-widest uppercase group-hover:gap-3 transition-all">
                                                EXPLORE →
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── PROCESS ──────────────────────────────────────────────────── */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-14"
                        >
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">How We Work</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                                Our 6-Step<br />Process
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {steps.map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className="group relative overflow-hidden"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={step.img}
                                            alt={step.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-50" />
                                        <span className="absolute top-4 left-4 text-5xl font-black text-white text-opacity-20 leading-none select-none">
                                            {step.num}
                                        </span>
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

                {/* ── FEATURED PROJECTS ────────────────────────────────────────── */}
                <section className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4"
                        >
                            <div>
                                <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Case Studies</p>
                                <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                                    Featured<br />Projects
                                </h2>
                            </div>
                            <Link to="/gallery" className="text-red-400 text-xs font-bold tracking-widest uppercase hover:text-white transition-colors">
                                VIEW ALL PROJECTS →
                            </Link>
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {projects.map((project, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="group relative overflow-hidden bg-black cursor-pointer"
                                >
                                    <div className="relative h-80 overflow-hidden">
                                        <img
                                            src={project.img}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black via-opacity-20 to-transparent" />
                                        <div className="absolute bottom-0 left-0 right-0 p-6">
                                            <span className="text-red-400 text-xs font-bold tracking-widest uppercase block mb-1">{project.category}</span>
                                            <h3 className="text-white font-black text-xl leading-tight mb-1">{project.title}</h3>
                                            <p className="text-gray-400 text-sm">{project.location}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
                <section className="py-24 bg-neutral-950 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-14 text-center"
                        >
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Client Stories</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                                What Our Clients Say
                            </h2>
                        </motion.div>

                        <div className="relative max-w-3xl mx-auto">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTestimonial}
                                    initial={{ opacity: 0, x: 40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -40 }}
                                    transition={{ duration: 0.4 }}
                                    className="text-center"
                                >
                                    <div className="text-red-400 text-5xl font-black leading-none mb-6">"</div>
                                    <p className="text-white text-xl sm:text-2xl font-light leading-relaxed mb-8">
                                        {testimonials[activeTestimonial].text}
                                    </p>
                                    <div className="flex items-center justify-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white font-black text-sm">
                                            {testimonials[activeTestimonial].avatar}
                                        </div>
                                        <div className="text-left">
                                            <div className="text-white font-bold">{testimonials[activeTestimonial].name}</div>
                                            <div className="text-gray-400 text-sm">{testimonials[activeTestimonial].role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Dots */}
                            <div className="flex justify-center gap-2 mt-10">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveTestimonial(i)}
                                        className={`transition-all duration-300 rounded-full ${i === activeTestimonial ? 'w-8 h-2 bg-red-600' : 'w-2 h-2 bg-gray-600 hover:bg-gray-400'
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── FAQ ──────────────────────────────────────────────────────── */}
                <section className="py-24 bg-black">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-14 text-center"
                        >
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
                                Frequently Asked
                            </h2>
                        </motion.div>

                        <div>
                            {faqs.map((faq, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.06 }}
                                >
                                    <FaqItem q={faq.q} a={faq.a} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── FULL-WIDTH CTA ───────────────────────────────────────────── */}
                <section className="relative py-32 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-75" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="text-red-400 text-xs font-bold tracking-widest uppercase mb-4">Ready to Begin?</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                                Let's Build Something<br />Extraordinary Together
                            </h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
                                Book a free consultation and get a detailed project proposal within 48 hours.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/consultation"
                                    className="px-10 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors"
                                >
                                    FREE CONSULTATION
                                </Link>
                                <a
                                    href="tel:+918500603808"
                                    className="px-10 py-4 border-2 border-white text-white font-black text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
                                >
                                    +91 85006 03808
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ── DARK FOOTER STRIP ────────────────────────────────────────── */}
                <div className="bg-neutral-950 border-t border-white border-opacity-5 py-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <span className="text-white font-black text-xl tracking-tight">LIVINT<span className="text-red-400">INFRA</span></span>
                            <p className="text-gray-500 text-xs mt-1">Building extraordinary spaces since 2022</p>
                        </div>
                        <div className="flex flex-wrap gap-6 justify-center">
                            {services.map((s) => (
                                <Link key={s.to} to={s.to} className="text-gray-500 text-xs hover:text-red-400 transition-colors font-medium">
                                    {s.title}
                                </Link>
                            ))}
                        </div>
                        <div className="text-gray-600 text-xs">© 2024 LIVINTINFRA</div>
                    </div>
                </div>

            </div>
        </>
    );
};

export default ServiceSelection;
