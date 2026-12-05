import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const services = [
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
        title: 'Modular Kitchen',
        description: 'Custom-designed kitchens with premium materials and smart storage solutions.',
        features: ['Custom Cabinets', 'Premium Appliances', 'Smart Storage'],
        color: 'text-teal-600 bg-teal-50',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        ),
        title: 'Bedroom Design',
        description: 'Comfortable and stylish bedrooms that promote rest and relaxation.',
        features: ['Custom Wardrobes', 'Lighting Design', 'Space Optimization'],
        color: 'text-blue-600 bg-blue-50',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        title: 'Office Interiors',
        description: 'Productive workspaces that inspire creativity and enhance productivity.',
        features: ['Ergonomic Design', 'Tech Integration', 'Collaborative Spaces'],
        color: 'text-indigo-600 bg-indigo-50',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
        ),
        title: 'Living Room',
        description: 'Elegant living spaces perfect for entertaining and family time.',
        features: ['Furniture Selection', 'Color Coordination', 'Lighting Design'],
        color: 'text-teal-600 bg-teal-50',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Home Renovation',
        description: 'Complete home makeovers that transform your entire living experience.',
        features: ['Full Planning', 'Project Management', 'Quality Materials'],
        color: 'text-blue-600 bg-blue-50',
    },
    {
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        title: 'Design Consultation',
        description: 'Expert advice and planning to bring your vision to life.',
        features: ['Space Analysis', 'Design Concepts', 'Budget Planning'],
        color: 'text-indigo-600 bg-indigo-50',
    },
];

const Services = () => {
    return (
        <section className="bg-white py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-50 border border-teal-200 rounded-full text-teal-700 text-xs font-semibold mb-4">
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                        Interior Design Services
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                                Complete Interior Solutions
                            </h2>
                            <p className="text-gray-500 max-w-xl leading-relaxed">
                                From concept to completion — we transform every space with precision, creativity, and craftsmanship.
                            </p>
                        </div>
                        <Link to="/services"
                            className="flex-shrink-0 inline-flex items-center gap-2 text-teal-600 font-semibold text-sm hover:text-teal-700 transition-colors">
                            View all services
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </motion.div>

                {/* Services grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.07 }}
                            viewport={{ once: true }}
                            className="group p-6 bg-white border border-gray-100 rounded-xl hover:border-teal-200 hover:shadow-lg transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className={`w-11 h-11 rounded-lg flex items-center justify-center mb-4 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                                {service.icon}
                            </div>

                            <h3 className="font-bold text-gray-900 text-base mb-2">{service.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.description}</p>

                            {/* Features */}
                            <ul className="space-y-1.5 mb-5">
                                {service.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                                        <svg className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Link to="/services"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 group-hover:gap-2 transition-all">
                                Learn more
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
