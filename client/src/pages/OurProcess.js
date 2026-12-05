import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const steps = [
    {
        num: '01',
        title: 'Discovery & Consultation',
        subtitle: 'Understanding Your Vision',
        desc: 'We begin with a free 30-minute consultation to understand your goals, budget, timeline, and vision. This is where we listen — deeply — before we plan anything.',
        details: [
            'Free 30-minute discovery call',
            'Site visit scheduling',
            'Budget & timeline alignment',
            'Initial scope definition',
            'Stakeholder introductions',
        ],
        img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        num: '02',
        title: 'Site Assessment',
        subtitle: 'Measuring What Matters',
        desc: 'Our team visits your site to conduct a thorough assessment — precise measurements, structural evaluation, utility mapping, and feasibility analysis before any design begins.',
        details: [
            'Precise site measurements',
            'Structural condition review',
            'Utility & services mapping',
            'Feasibility analysis',
            'Site photography & documentation',
        ],
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        num: '03',
        title: 'Design & Planning',
        subtitle: 'Bringing Ideas to Life',
        desc: 'Our designers create detailed 2D layouts, 3D renders, and execution-ready drawings. You see exactly what your space will look like before a single nail is hammered.',
        details: [
            '2D floor plan layouts',
            'Photorealistic 3D renders',
            'Material & finish boards',
            'Execution-ready drawings',
            'Design revision rounds',
        ],
        img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        num: '04',
        title: 'Material Sourcing & Procurement',
        subtitle: 'Quality at Every Level',
        desc: 'We source and procure all materials, finishes, and fixtures — quality-checked, rate-benchmarked, and delivered on schedule. No surprises, no shortcuts.',
        details: [
            'Premium material sourcing',
            'Rate benchmarking & cost control',
            'Vendor coordination',
            'Quality inspection at source',
            'Timely delivery scheduling',
        ],
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        num: '05',
        title: 'Execution & Build',
        subtitle: 'Precision in Every Detail',
        desc: 'Our skilled teams execute the project with precision — civil, interior, MEP, and fit-out works coordinated under one plan. Daily progress updates keep you informed at every stage.',
        details: [
            'Coordinated multi-trade execution',
            'Daily progress reporting',
            'On-site quality checks',
            'Timeline milestone tracking',
            'Zero-compromise quality standards',
        ],
        img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
    {
        num: '06',
        title: 'Handover & Support',
        subtitle: 'Beyond Completion',
        desc: 'We conduct a thorough walkthrough, resolve any snags, and hand over your completed space with full documentation, warranties, and ongoing support.',
        details: [
            'Final quality walkthrough',
            'Snag resolution',
            'Warranty documentation',
            'Operational readiness check',
            '1-year post-handover support',
        ],
        img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    },
];

const faqs = [
    { q: 'How long does the entire process take?', a: 'Timelines vary by project scope. A standard interior fit-out takes 4–8 weeks. Infrastructure projects range from 3–18 months. We provide a precise timeline after the site assessment.' },
    { q: 'Can I make changes after the design is approved?', a: 'Minor changes can be accommodated during execution. Major scope changes may affect timeline and cost. We encourage thorough design review before execution begins to minimise changes.' },
    { q: 'How do you keep me updated during the project?', a: 'You receive daily progress updates via WhatsApp, weekly summary reports, and have direct access to your dedicated project manager throughout the project.' },
    { q: 'What happens if there are delays?', a: 'We proactively communicate any potential delays and their causes. Our contracts include clear milestone commitments and we take accountability for delays within our control.' },
    { q: 'Do you handle all permits and approvals?', a: 'Yes. We manage all necessary permits, regulatory approvals, and compliance requirements on your behalf, ensuring a completely hassle-free experience.' },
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

const OurProcess = () => {
    return (
        <>
            <SEO
                title="Our Process | How We Work | LIVINTINFRA"
                description="Discover LIVINTINFRA's 6-step design and build process — from discovery and site assessment to execution and handover. Transparent, structured, and client-focused."
                keywords="our process, design build process, construction process, interior design process, LIVINTINFRA, Mumbai"
                url="/our-process"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">

                {/* Accent line */}
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }} />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                How We Work
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                A System Built for
                                <span className="block text-red-500">Predictable Results</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                                Six structured steps. One point of accountability. Zero surprises. This is how we deliver every project — on time, on budget, and beyond expectation.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* STEPS */}
                <section className="py-8 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.num}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.6 }}
                                className={`grid grid-cols-1 lg:grid-cols-2 gap-0 mb-px ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                {/* Image side */}
                                <div className={`relative h-72 sm:h-80 lg:h-96 overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <img
                                        src={step.img}
                                        alt={step.title}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-40" />
                                    {/* Step number watermark */}
                                    <span className="absolute bottom-4 right-6 text-8xl font-black text-white opacity-10 leading-none select-none">
                                        {step.num}
                                    </span>
                                </div>

                                {/* Content side */}
                                <div className={`bg-neutral-950 border border-white border-opacity-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-red-500 text-xs font-black tracking-widest uppercase">STEP {step.num}</span>
                                        <div className="h-px flex-1 bg-white bg-opacity-10" />
                                    </div>
                                    <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-2">{step.subtitle}</p>
                                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-4 leading-tight">{step.title}</h2>
                                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">{step.desc}</p>
                                    <ul className="space-y-2">
                                        {step.details.map((d, j) => (
                                            <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                                                {d}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* WHY IT WORKS */}
                <section className="py-24 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Why It Works</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Built on Structure,<br />Delivered with Accountability</h2>
                        </motion.div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white bg-opacity-5">
                            {[
                                { icon: '🎯', title: 'Single-Point Accountability', desc: 'One team, one contract, one point of contact. No coordination stress, no finger-pointing.' },
                                { icon: '📊', title: 'Transparent Reporting', desc: 'Daily updates, weekly summaries, and real-time access to project milestones and costs.' },
                                { icon: '⏱', title: 'Strict Timeline Adherence', desc: 'Milestone-based scheduling with proactive risk management to keep projects on track.' },
                                { icon: '💰', title: 'Budget Transparency', desc: 'BOQ-based costing with no hidden charges. Every rupee is accounted for and justified.' },
                                { icon: '🔍', title: 'Quality at Every Stage', desc: 'Multi-point quality checks throughout execution — not just at the end.' },
                                { icon: '🤝', title: 'Post-Handover Support', desc: '1-year warranty and dedicated support after project completion for complete peace of mind.' },
                            ].map((item, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                                    className="bg-black p-8">
                                    <div className="text-3xl mb-4">{item.icon}</div>
                                    <h3 className="text-white font-black text-lg mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-24 bg-black">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14 text-center">
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">Got Questions?</p>
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">Process FAQs</h2>
                        </motion.div>
                        <div>{faqs.map((faq, i) => <FaqItem key={i} q={faq.q} a={faq.a} />)}</div>
                    </div>
                </section>

                {/* CTA */}
                <section className="relative py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Start Your Project</p>
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                                Ready to Experience<br />the Process?
                            </h2>
                            <p className="text-gray-300 text-lg mb-10 max-w-xl mx-auto">
                                Book a free consultation and let's walk through how we'll deliver your project — step by step.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/consultation" className="px-10 py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">
                                    FREE CONSULTATION
                                </Link>
                                <Link to="/gallery" className="px-10 py-4 border-2 border-white text-white font-black text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
                                    VIEW CASE STUDIES
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

            </div>
        </>
    );
};

export default OurProcess;
