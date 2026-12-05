import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import SEO from '../components/SEO';

const contactInfo = [
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
        ),
        label: 'Call Us',
        value: '+91 85006 03808',
        sub: 'Mon–Sat, 9am–7pm',
        href: 'tel:+918500603808',
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
        ),
        label: 'WhatsApp',
        value: '+91 85006 03808',
        sub: 'Chat with us anytime',
        href: 'https://wa.me/918500603808?text=Hi%20LIVINTINFRA!%20I%27d%20like%20to%20discuss%20a%20project.',
        external: true,
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        label: 'Email',
        value: 'livintinfra@gmail.com',
        sub: 'We reply within 24 hours',
        href: 'mailto:livintinfra@gmail.com',
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        label: 'Office',
        value: 'Innov8 Times Square, Unit No. 2, 4th Floor, A Wing',
        sub: 'Time Square Building, Andheri Kurla Road, Marol, Nilkanth Park, Andheri (E), Mumbai — 400059',
        href: 'https://www.google.com/maps/dir/?api=1&destination=Innov8+Times+Square,+Andheri+Kurla+Road,+Marol,+Andheri+East,+Mumbai+400059',
        external: true,
    },
];

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

    const onSubmit = async (data) => {
        await new Promise(r => setTimeout(r, 800));
        console.log('Contact form:', data);
        setSubmitted(true);
        reset();
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <>
            <SEO
                title="Contact LIVINTINFRA | Get in Touch | Mumbai"
                description="Contact LIVINTINFRA for your design and construction project. Call +91 85006 03808, WhatsApp, or email livintinfra@gmail.com. Free consultation available."
                keywords="contact LIVINTINFRA, design build company contact, interior design Mumbai, construction company contact, free consultation"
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
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                            <div className="inline-flex items-center gap-2 px-4 py-2 border border-red-600 border-opacity-60 text-red-400 text-xs font-semibold tracking-widest uppercase mb-8">
                                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                Get in Touch
                            </div>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none tracking-tight mb-6">
                                Let's Build Something
                                <span className="block text-red-500">Extraordinary</span>
                            </h1>
                            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed">
                                Have a project in mind? We'd love to hear about it. Reach out and our team will get back to you within 24 hours.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* CONTACT GRID */}
                <section className="py-16 bg-neutral-950">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                            {/* LEFT: Contact info + map */}
                            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                                <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-6">Contact Information</p>

                                <div className="space-y-4 mb-10">
                                    {contactInfo.map((item, i) => (
                                        <a key={i} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined}
                                            className="flex items-start gap-4 p-4 bg-black border border-white border-opacity-5 hover:border-red-600 hover:border-opacity-40 transition-all group">
                                            <div className="w-10 h-10 bg-red-600 bg-opacity-10 flex items-center justify-center flex-shrink-0 text-red-400 group-hover:bg-red-600 group-hover:text-white transition-all">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <div className="text-xs text-gray-500 font-bold tracking-widest uppercase mb-0.5">{item.label}</div>
                                                <div className="text-white font-semibold text-sm">{item.value}</div>
                                                <div className="text-gray-500 text-xs mt-0.5">{item.sub}</div>
                                            </div>
                                        </a>
                                    ))}
                                </div>

                                {/* Hours */}
                                <div className="bg-black border border-white border-opacity-5 p-6 mb-8">
                                    <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-4">Office Hours</p>
                                    <div className="space-y-2">
                                        {[['Monday – Friday', '9:00 AM – 7:00 PM'], ['Saturday', '10:00 AM – 5:00 PM'], ['Sunday', 'Closed']].map(([day, time]) => (
                                            <div key={day} className="flex justify-between text-sm">
                                                <span className="text-gray-400">{day}</span>
                                                <span className="text-white font-medium">{time}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Map */}
                                <div className="overflow-hidden border border-white border-opacity-10">
                                    <iframe
                                        title="LIVINTINFRA Location"
                                        src="https://maps.google.com/maps?q=Innov8+Times+Square,+Andheri+Kurla+Road,+Marol,+Andheri+East,+Mumbai+400059&z=16&output=embed"
                                        width="100%" height="220" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                                        allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                                    />
                                    <div className="p-3 bg-black text-center">
                                        <a href="https://www.google.com/maps/dir/?api=1&destination=Innov8+Times+Square,+Andheri+Kurla+Road,+Marol,+Andheri+East,+Mumbai+400059" target="_blank" rel="noopener noreferrer"
                                            className="text-xs text-red-400 font-bold tracking-widest uppercase hover:text-white transition-colors">
                                            GET DIRECTIONS →
                                        </a>
                                    </div>
                                </div>
                            </motion.div>

                            {/* RIGHT: Form */}
                            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
                                <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-6">Send Us a Message</p>

                                {submitted ? (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                        className="bg-black border border-red-600 border-opacity-40 p-10 text-center">
                                        <div className="text-4xl mb-4">✓</div>
                                        <h3 className="text-white font-black text-xl mb-2">Message Sent!</h3>
                                        <p className="text-gray-400 text-sm">We'll get back to you within 24 hours.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Full Name *</label>
                                                <input {...register('name', { required: 'Required' })}
                                                    className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="Your name" />
                                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Email *</label>
                                                <input type="email" {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                                                    className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="your@email.com" />
                                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Phone *</label>
                                                <input type="tel" {...register('phone', { required: 'Required' })}
                                                    className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                    placeholder="+91 XXXXX XXXXX" />
                                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Service</label>
                                                <select {...register('service')}
                                                    className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors">
                                                    <option value="">Select a service</option>
                                                    <option value="infrastructure">Infrastructure</option>
                                                    <option value="interior">Interior Design</option>
                                                    <option value="prefab">Prefab Construction</option>
                                                    <option value="food-kiosks">Food Kiosks</option>
                                                    <option value="dome-homes">Dome Homes</option>
                                                    <option value="furniture">Custom Furniture</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Project Location</label>
                                            <input {...register('location')}
                                                className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder-gray-600"
                                                placeholder="City, State" />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 tracking-widest uppercase mb-2">Message *</label>
                                            <textarea {...register('message', { required: 'Required' })} rows={5}
                                                className="w-full bg-black border border-white border-opacity-10 text-white text-sm px-4 py-3 focus:outline-none focus:border-red-600 transition-colors resize-none placeholder-gray-600"
                                                placeholder="Tell us about your project — scope, timeline, budget..." />
                                            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                                        </div>

                                        <button type="submit" disabled={isSubmitting}
                                            className="w-full py-4 bg-red-600 text-white font-black text-sm tracking-widest uppercase hover:bg-red-500 transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                                            {isSubmitting ? (
                                                <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>SENDING...</>
                                            ) : 'SEND MESSAGE →'}
                                        </button>

                                        <p className="text-gray-600 text-xs text-center">
                                            Or book directly via{' '}
                                            <Link to="/consultation" className="text-red-400 hover:text-white transition-colors font-bold">Free Consultation</Link>
                                        </p>
                                    </form>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </section>

            </div>
        </>
    );
};

export default Contact;
