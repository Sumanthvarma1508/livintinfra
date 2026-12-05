import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '6', label: 'Service Verticals' },
    { value: '2+', label: 'Years Experience' },
];

const values = [
    { icon: '🎯', title: 'Quality First', desc: 'We never compromise on materials, craftsmanship, or execution. Every project reflects our commitment to excellence.' },
    { icon: '🤝', title: 'Client-Centric', desc: 'Your vision drives everything we do. We listen deeply, plan carefully, and deliver exactly what you imagined.' },
    { icon: '⚡', title: 'On-Time Delivery', desc: 'We respect your time. Milestone-based scheduling and proactive management ensure projects finish when promised.' },
    { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden costs, no surprises. BOQ-based costing with full visibility into every rupee spent.' },
    { icon: '🌱', title: 'Sustainable Practices', desc: 'We prioritize eco-friendly materials and responsible construction practices across all our services.' },
    { icon: '🔧', title: 'Post-Completion Support', desc: '1-year warranty and dedicated support after handover. We stand behind every project we deliver.' },
];

const team = [
    { name: 'Founding Team', role: 'Design & Build Leadership', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Engineering Division', role: 'Infrastructure & Prefab', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { name: 'Design Studio', role: 'Interior & Furniture', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
];

const About = () => {
    return (
        <>
            <SEO
                title="About LIVINTINFRA | Design & Build Company | Mumbai"
                description="LIVINTINFRA is a full-service design and construction company based in Mumbai. 50+ projects, 6 service verticals, 98% client satisfaction. Learn our story, mission, and values."
                keywords="about LIVINTINFRA, design build company Mumbai, construction company, interior design company, prefab construction, dome homes"
                ogImage="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">

                {/* Accent line */}
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center opacity-15"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }} />
                    <div className="absolute inset-0 bg-black" style={{ opacity: 0.85 }} />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                Our Story
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6 max-w-4xl">
                                Building Extraordinary
                                <span className="block text-red-500">Spaces Since 2022</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
                                LIVINTINFRA is a full-service design and construction company based in Mumbai. We transform ideas into reality — from large-scale infrastructure to bespoke interiors, prefab homes, food kiosks, geodesic domes, and custom furniture.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* STATS */}
                <section className="bg-red-600 py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {stats.map((s, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="text-center">
                                    <div className="text-4xl sm:text-5xl font-black text-white leading-none mb-1">{s.value}</div>
                                    <div className="text-white text-opacity-80 text-sm font-semibold tracking-wide uppercase">{s.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* WHO WE ARE */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                                <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Who We Are</p>
                                <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
                                    One Partner.<br />Six Specialisations.
                                </h2>
                                <p className="text-gray-400 text-base leading-relaxed mb-6">
                                    Founded in 2022, LIVINTINFRA was built on a simple belief: clients deserve a single, accountable partner who can handle every aspect of their space — from the foundation to the furniture.
                                </p>
                                <p className="text-gray-400 text-base leading-relaxed mb-8">
                                    Today, we operate across six specialised verticals — Infrastructure, Interior Design, Prefab Construction, Food Kiosks, Dome Homes, and Custom Furniture — delivering 50+ projects with a 98% client satisfaction rate.
                                </p>
                                <Link to="/consultation" className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">
                                    WORK WITH US →
                                </Link>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600',
                                        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600',
                                        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
                                        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
                                    ].map((img, i) => (
                                        <div key={i} className="relative h-44 overflow-hidden">
                                            <img src={img} alt="LIVINTINFRA work" className="w-full h-full object-cover" loading="lazy" />
                                            <div className="absolute inset-0 bg-black bg-opacity-30" />
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* MISSION & VISION */}
                <section className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Purpose & Direction</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Mission & Vision</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white bg-opacity-10">
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-neutral-950 p-10 sm:p-14">
                                <div className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Mission</div>
                                <h3 className="text-3xl font-black text-white mb-6 leading-tight">Transform ordinary spaces into extraordinary experiences.</h3>
                                <p className="text-gray-400 text-base leading-relaxed">
                                    We exist to deliver design and construction solutions that exceed expectations — through innovative thinking, exceptional craftsmanship, and a relentless commitment to quality. Every project we take on is an opportunity to create something that lasts.
                                </p>
                            </motion.div>
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="bg-black p-10 sm:p-14">
                                <div className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Our Vision</div>
                                <h3 className="text-3xl font-black text-white mb-6 leading-tight">Be India's most trusted design-build partner for spaces that inspire.</h3>
                                <p className="text-gray-400 text-base leading-relaxed">
                                    We are building toward a future where every client — residential or commercial — has access to a single, accountable partner who can take their space from concept to completion with complete transparency and zero compromise.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* VALUES */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">What We Stand For</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Core Values</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-5">
                            {values.map((v, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                                    className="bg-black p-8">
                                    <div className="text-3xl mb-4">{v.icon}</div>
                                    <h3 className="text-white font-black text-lg mb-3">{v.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TEAM */}
                <section className="py-24 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">The People Behind the Work</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Our Team</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white bg-opacity-10">
                            {team.map((member, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="group bg-black overflow-hidden">
                                    <div className="relative h-64 overflow-hidden">
                                        <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                                        <div className="absolute bottom-4 left-5">
                                            <div className="text-white font-black text-lg">{member.name}</div>
                                            <div className="text-red-400 text-xs font-bold tracking-widest uppercase">{member.role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Let's Build Together</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                                Ready to Start<br />Your Project?
                            </h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
                                Book a free consultation and let's discuss how we can bring your vision to life.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/consultation" className="px-10 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">
                                    FREE CONSULTATION
                                </Link>
                                <Link to="/gallery" className="px-10 py-4 border-2 border-white text-white font-black text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
                                    VIEW OUR WORK
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </div>
        </>
    );
};

export default About;
