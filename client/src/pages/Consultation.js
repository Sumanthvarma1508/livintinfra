import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';
import SEO from '../components/SEO';

const projectTypes = [
    { value: 'kitchen', label: 'Modular Kitchen' },
    { value: 'bedroom', label: 'Bedroom Design' },
    { value: 'living-room', label: 'Living Room' },
    { value: 'office', label: 'Office Interiors' },
    { value: 'full-home', label: 'Full Home Design' },
    { value: 'renovation', label: 'Home Renovation' },
    { value: 'infrastructure', label: 'Infrastructure' },
    { value: 'prefab', label: 'Prefab Construction' },
    { value: 'food-kiosk', label: 'Food Kiosk / F&B' },
    { value: 'dome', label: 'Dome Home / Glamping' },
    { value: 'furniture', label: 'Custom Furniture' },
];

const budgetRanges = [
    { value: 'under-50k', label: 'Under ₹50,000' },
    { value: '50k-100k', label: '₹50,000 – ₹1,00,000' },
    { value: '100k-200k', label: '₹1,00,000 – ₹2,00,000' },
    { value: '200k-500k', label: '₹2,00,000 – ₹5,00,000' },
    { value: 'above-500k', label: 'Above ₹5,00,000' },
];

const benefits = [
    { icon: '🕐', title: 'Free 60-Min Session', desc: 'No cost, no obligation. Just expert advice.' },
    { icon: '📐', title: 'Space Analysis', desc: 'We assess your space and identify opportunities.' },
    { icon: '💰', title: 'Budget Planning', desc: 'Honest cost estimates aligned to your budget.' },
    { icon: '🎨', title: 'Design Concepts', desc: 'Initial ideas and material recommendations.' },
    { icon: '📅', title: 'Timeline Discussion', desc: 'Realistic project timelines from day one.' },
    { icon: '📋', title: 'Detailed Proposal', desc: 'Written proposal within 48 hours of consultation.' },
];

const Consultation = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            await axios.post('/api/consultation', data);
            toast.success("Consultation request submitted! We'll contact you within 24 hours.", {
                style: { background: '#1a0a0a', color: '#fff', border: '1px solid rgba(220,38,38,0.3)' },
                iconTheme: { primary: '#dc2626', secondary: '#fff' },
            });
            reset();
        } catch (error) {
            toast.error(error.response?.data?.details || 'Something went wrong. Please try again.', {
                style: { background: '#1a0a0a', color: '#fff', border: '1px solid rgba(220,38,38,0.3)' },
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <SEO
                title="Free Consultation | Book Your Project Meeting | LIVINTINFRA"
                description="Book a free 60-minute consultation with LIVINTINFRA. Get expert advice on infrastructure, interior design, prefab construction, food kiosks, dome homes, and custom furniture."
                keywords="free consultation, design consultation Mumbai, construction consultation, interior design advice, LIVINTINFRA consultation"
                ogImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
            />
            <div className="bg-black min-h-screen pt-14 sm:pt-16">

                {/* Accent line */}
                <div className="h-1 w-full bg-red-600" />

                {/* HERO */}
                <section className="relative py-20 sm:py-28 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center opacity-15"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000')" }} />
                    <div className="absolute inset-0 bg-black" style={{ opacity: 0.85 }} />
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                100% Free · No Obligation
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Book Your Free
                                <span className="block text-red-500">Consultation</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                                Tell us about your project and we'll connect you with the right expert. Free 60-minute session, detailed proposal within 48 hours.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* BENEFITS STRIP */}
                <section className="bg-neutral-950 border-y border-white border-opacity-5 py-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                            {benefits.map((b, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                                    className="text-center">
                                    <div className="text-2xl mb-2">{b.icon}</div>
                                    <div className="text-white font-bold text-xs mb-1">{b.title}</div>
                                    <div className="text-gray-500 text-xs leading-relaxed">{b.desc}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FORM + SIDEBAR */}
                <section className="py-16 bg-black">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                            {/* FORM — 2 cols */}
                            <div className="lg:col-span-2">
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                                    <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-6">Fill in Your Details</p>

                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                                        {/* Name + Email */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Full Name *</label>
                                                <input type="text" {...register('name', { required: 'Required', minLength: { value: 2, message: 'Min 2 characters' } })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="Your full name" />
                                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Email Address *</label>
                                                <input type="email" {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="your@email.com" />
                                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                                            </div>
                                        </div>

                                        {/* Phone + Location */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Phone Number *</label>
                                                <input type="tel" {...register('phone', { required: 'Required', minLength: { value: 10, message: 'Min 10 digits' } })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="+91 XXXXX XXXXX" />
                                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Project Location *</label>
                                                <input type="text" {...register('location', { required: 'Required' })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="City, State" />
                                                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
                                            </div>
                                        </div>

                                        {/* Project Type + Budget */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Service Required *</label>
                                                <select {...register('projectType', { required: 'Required' })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors">
                                                    <option value="">Select a service</option>
                                                    {projectTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                                                </select>
                                                {errors.projectType && <p className="text-red-500 text-xs mt-1">{errors.projectType.message}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Budget Range *</label>
                                                <select {...register('budget', { required: 'Required' })}
                                                    className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors">
                                                    <option value="">Select budget range</option>
                                                    {budgetRanges.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
                                                </select>
                                                {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget.message}</p>}
                                            </div>
                                        </div>

                                        {/* Message */}
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Tell Us About Your Project</label>
                                            <textarea {...register('message')} rows={5}
                                                className="w-full bg-neutral-950 border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors resize-none placeholder-gray-600"
                                                placeholder="Share your vision, timeline, or any specific requirements..." />
                                        </div>

                                        {/* Submit */}
                                        <button type="submit" disabled={isSubmitting}
                                            className="w-full py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                            {isSubmitting ? (
                                                <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>SUBMITTING...</>
                                            ) : 'SCHEDULE FREE CONSULTATION →'}
                                        </button>

                                        <p className="text-gray-600 text-xs text-center">
                                            By submitting, you agree to be contacted by our team. No spam, ever.
                                        </p>
                                    </form>
                                </motion.div>
                            </div>

                            {/* SIDEBAR — 1 col */}
                            <div className="space-y-5">
                                {/* Why us */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                                    className="bg-neutral-950 border border-white border-opacity-5 p-6">
                                    <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-5">Why Choose Us</p>
                                    <div className="space-y-4">
                                        {[['50+', 'Projects Delivered'], ['98%', 'Client Satisfaction'], ['24h', 'Response Time'], ['6', 'Service Verticals']].map(([val, label]) => (
                                            <div key={label} className="flex items-center gap-4">
                                                <div className="text-2xl font-black text-white w-14 flex-shrink-0">{val}</div>
                                                <div className="text-gray-400 text-sm">{label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Quick contact */}
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                                    className="bg-neutral-950 border border-white border-opacity-5 p-6">
                                    <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-5">Prefer to Talk?</p>
                                    <div className="space-y-3">
                                        <a href="tel:+918500603808"
                                            className="flex items-center gap-3 p-3 bg-black border border-white border-opacity-5 hover:border-red-600 hover:border-opacity-40 transition-all group">
                                            <div className="w-9 h-9 bg-red-600 bg-opacity-10 flex items-center justify-center flex-shrink-0 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-all">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500">Call Us</div>
                                                <div className="text-white text-sm font-semibold">+91 85006 03808</div>
                                            </div>
                                        </a>
                                        <a href="https://wa.me/918500603808?text=Hi%20LIVINTINFRA!%20I'd%20like%20to%20schedule%20a%20consultation."
                                            target="_blank" rel="noopener noreferrer"
                                            className="flex items-center gap-3 p-3 bg-black border border-white border-opacity-5 hover:border-red-600 hover:border-opacity-40 transition-all group">
                                            <div className="w-9 h-9 bg-red-600 bg-opacity-10 flex items-center justify-center flex-shrink-0 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-all">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500">WhatsApp</div>
                                                <div className="text-white text-sm font-semibold">Chat with us</div>
                                            </div>
                                        </a>
                                    </div>
                                </motion.div>

                                {/* Our services removed */}
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </>
    );
};

export default Consultation;
