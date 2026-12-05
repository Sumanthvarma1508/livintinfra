import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../../components/SEO';

const services = [
    {
        title: 'Street Food Kiosks',
        description: 'Compact, weather-resistant kiosks built for high-traffic street and outdoor locations.',
        features: ['Weather-Resistant Materials', 'Custom Brand Wrap', 'Built-in Storage', 'Easy Mobility'],
        details: 'Our street food kiosks are engineered for maximum visibility and operational efficiency in high-traffic outdoor locations. Built with powder-coated steel frames, weather-resistant cladding, and smart storage solutions, these kiosks are designed to withstand daily use while keeping your brand front and center.',
        benefits: ['High street visibility', 'Quick setup & teardown', 'Low operational cost', 'Durable all-weather build', 'Custom branding options'],
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
    },
    {
        title: 'Mall & Airport Kiosks',
        description: 'Premium indoor kiosks with high-end finishes for malls, airports, and commercial complexes.',
        features: ['Premium Finishes', 'Integrated LED Lighting', 'POS Counter Ready', 'Display Shelving'],
        details: 'Sophisticated kiosk designs crafted for premium indoor environments. These kiosks feature high-end finishes, integrated LED lighting, smart POS-ready counters, and display shelving to elevate your brand presence in competitive retail environments.',
        benefits: ['Premium brand image', 'Increased foot traffic', 'Efficient service flow', 'Attractive product display', 'Easy maintenance'],
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    },
    {
        title: 'Food Truck Builds',
        description: 'Complete food truck builds from scratch with fully equipped commercial kitchens.',
        features: ['Commercial Kitchen Setup', 'Custom Exterior Wrap', 'Gas & Electrical Systems', 'Health Code Compliant'],
        details: 'We design and build complete food truck solutions from the ground up. Each truck includes a fully equipped commercial kitchen, custom exterior branding, all gas and electrical systems, ventilation, and health code compliance — a complete turnkey mobile food business.',
        benefits: ['Mobile business flexibility', 'Full commercial kitchen', 'Brand-ready exterior', 'Regulatory compliant', 'Turnkey solution'],
        image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80',
    },
    {
        title: 'Café Fit-outs',
        description: 'Complete café and small restaurant interior fit-outs with kitchen and seating design.',
        features: ['Kitchen Design & Build', 'Seating Layout', 'Bar Counter Design', 'Lighting & Ambience'],
        details: 'Our café and restaurant fit-out service covers everything from kitchen design and build to seating layout, bar counters, and ambient lighting. We create spaces that are both operationally efficient and visually inviting for your customers.',
        benefits: ['Optimized kitchen workflow', 'Inviting customer experience', 'Brand-consistent design', 'Regulatory compliant', 'On-time delivery'],
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    },
    {
        title: 'Kiosk Branding',
        description: 'Complete branding, signage, and visual identity solutions for your food business.',
        features: ['Logo & Brand Design', 'LED Signage', 'Menu Boards', 'Packaging Design'],
        details: 'A great kiosk needs great branding. Our branding and signage service covers everything from logo design and brand identity to LED signage, digital menu boards, and packaging design — ensuring your food business looks professional and memorable.',
        benefits: ['Strong brand recognition', 'Professional appearance', 'Increased sales', 'Consistent identity', 'Digital menu options'],
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    },
    {
        title: 'Kiosk Consultation',
        description: 'Expert consultation to plan the perfect kiosk or food truck setup for your business.',
        features: ['Location Analysis', 'Budget Planning', 'Design Concepts', 'Permit Guidance'],
        details: 'Our consultation service helps you make the right decisions before you invest. We analyze your target location, plan your budget, develop design concepts, and guide you through all necessary permits and approvals for a smooth launch.',
        benefits: ['Informed decision making', 'Optimized budget', 'Risk reduction', 'Faster approvals', 'Expert guidance'],
        image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80',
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
    { q: 'How long does a kiosk build take?', a: 'A standard street kiosk takes 7–14 days. Mall kiosks and food truck builds typically take 15–30 days depending on complexity and customization.' },
    { q: 'Do you handle permits for kiosks?', a: 'We provide guidance on all required permits and can assist with the application process for your kiosk or food truck setup.' },
    { q: 'Can I customize the design completely?', a: 'Yes. Every kiosk and food truck we build is fully custom. We work from your brand guidelines or help you develop a brand identity from scratch.' },
    { q: 'Do you offer maintenance after delivery?', a: 'Yes, we offer post-delivery maintenance packages to keep your kiosk or food truck in top condition.' },
];

const FoodKiosksServices = () => {
    const [selected, setSelected] = useState(null);

    return (
        <>
            <SEO
                title="Food Kiosk Services | Street Kiosks, Food Trucks & Café Fit-outs | LIVINTINFRA"
                description="Complete food kiosk services: street kiosks, mall kiosks, food truck builds, café fit-outs, branding, and consultation. Custom builds for your food business."
                keywords="food kiosk services, food truck build, mall kiosk, street kiosk, café fit-out, kiosk branding, food business setup"
                url="/food-kiosks/services"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-24 sm:py-32 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=2000')" }} />
                    <div className="absolute inset-0 bg-black bg-opacity-80" />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">What We Build</p>
                            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Food Kiosk<br /><span className="text-red-500">Services</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                                From street kiosks to full food truck builds — everything you need to launch and grow your food business.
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
                                                <span className="text-xs font-bold tracking-widest uppercase text-red-500 bg-black bg-opacity-70 px-3 py-1">Food Kiosks</span>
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
                            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">Ready to Launch<br />Your Food Business?</h2>
                            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get a free consultation and let us build the perfect kiosk or food truck for your brand.</p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link to="/food-kiosks/contact" className="px-8 py-4 bg-red-600 text-white font-bold text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET FREE QUOTE</Link>
                                <Link to="/food-kiosks/projects" className="px-8 py-4 border border-white border-opacity-30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-10 transition-colors">VIEW PROJECTS</Link>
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
                                    <Link to="/food-kiosks/contact" onClick={() => setSelected(null)} className="flex-1 py-3 bg-red-600 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-red-500 transition-colors">GET QUOTE</Link>
                                    <Link to="/food-kiosks/projects" onClick={() => setSelected(null)} className="flex-1 py-3 border border-white border-opacity-20 text-white font-bold text-center text-sm tracking-widest uppercase hover:bg-white hover:bg-opacity-5 transition-colors">ALL PROJECTS</Link>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default FoodKiosksServices;
