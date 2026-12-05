import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';

const Blog = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedBlogPost, setSelectedBlogPost] = useState(null);

    const openBlogModal = (post) => {
        setSelectedBlogPost(post);
    };

    const closeBlogModal = () => {
        setSelectedBlogPost(null);
    };
    const blogPosts = [
        {
            id: 1,
            title: "10 Kitchen Design Trends for 2024",
            excerpt: "Discover the latest kitchen design trends that are shaping modern homes this year.",
            content: "Discover the latest kitchen design trends that are shaping modern homes this year. From smart appliances to sustainable materials, 2024 brings exciting innovations to kitchen design. Bold colors are making a comeback with deep blues and forest greens taking center stage. Open shelving continues to be popular, allowing homeowners to display their favorite dishes and cookware. Integrated technology, including voice-controlled lighting and smart refrigerators, is becoming standard in modern kitchens. Natural materials like reclaimed wood and stone countertops add warmth and character to contemporary designs. The trend toward larger islands provides more workspace and creates a natural gathering spot for families. Mixed metals are gaining popularity, with designers combining brass, copper, and stainless steel for visual interest.",
            fullContent: "Discover the latest kitchen design trends that are shaping modern homes this year. From smart appliances to sustainable materials, 2024 brings exciting innovations to kitchen design.\n\n**Bold Color Palettes**\nBold colors are making a comeback with deep blues and forest greens taking center stage. These rich, saturated hues create dramatic focal points and pair beautifully with natural materials.\n\n**Open Shelving Revolution**\nOpen shelving continues to be popular, allowing homeowners to display their favorite dishes and cookware. This trend creates an airy feeling and encourages mindful organization of beautiful kitchen items.\n\n**Smart Technology Integration**\nIntegrated technology, including voice-controlled lighting and smart refrigerators, is becoming standard in modern kitchens. These innovations enhance functionality while maintaining aesthetic appeal.\n\n**Natural Materials**\nNatural materials like reclaimed wood and stone countertops add warmth and character to contemporary designs. Sustainability meets style in these timeless choices.\n\n**Functional Islands**\nThe trend toward larger islands provides more workspace and creates a natural gathering spot for families. Modern islands often include seating, storage, and even cooking facilities.\n\n**Mixed Metal Finishes**\nMixed metals are gaining popularity, with designers combining brass, copper, and stainless steel for visual interest. This approach adds depth and sophistication to kitchen designs.",
            image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "Sarah Johnson",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Kitchen Design",
            date: "March 15, 2024",
            readTime: "5 min read",
            tags: ["Kitchen", "Trends", "2024", "Modern Design"]
        },
        {
            id: 2,
            title: "Creating a Cozy Bedroom Sanctuary",
            excerpt: "Transform your bedroom into a peaceful retreat with these expert design tips.",
            content: "Transform your bedroom into a peaceful retreat with these expert design tips. Creating a cozy bedroom sanctuary starts with choosing the right color palette - soft, muted tones like warm grays, sage greens, and dusty blues promote relaxation. Layer different textures through throw pillows, blankets, and rugs to add visual interest and comfort. Lighting plays a crucial role in setting the mood; consider installing dimmer switches and adding bedside lamps for ambient lighting. Invest in quality bedding made from natural materials like cotton or linen for ultimate comfort. Keep clutter to a minimum by incorporating smart storage solutions like under-bed drawers and floating nightstands. Add personal touches through artwork, plants, and meaningful decorative objects that make the space uniquely yours.",
            image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "Emma Davis",
                avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Bedroom Design",
            date: "March 10, 2024",
            readTime: "4 min read"
        },
        {
            id: 3,
            title: "Maximizing Small Living Spaces",
            excerpt: "Smart design solutions to make your small living room feel spacious and functional.",
            content: "Smart design solutions to make your small living room feel spacious and functional. When working with limited square footage, every design decision counts. Use light colors on walls and ceilings to create the illusion of more space, and strategically place mirrors to reflect light and make rooms appear larger. Multi-functional furniture is essential - consider ottomans with storage, nesting tables, and wall-mounted shelves. Vertical storage solutions draw the eye upward and make ceilings appear higher. Choose furniture with exposed legs to create visual flow and make the space feel less cluttered. Use area rugs to define different zones within the room, creating the feeling of separate spaces. Keep window treatments minimal to maximize natural light, and consider using sheer curtains instead of heavy drapes.",
            image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "Michael Chen",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Living Room",
            date: "March 5, 2024",
            readTime: "6 min read"
        },
        {
            id: 4,
            title: "Sustainable Interior Design: Eco-Friendly Materials",
            excerpt: "Learn about sustainable materials and practices for environmentally conscious design.",
            content: "Learn about sustainable materials and practices for environmentally conscious design. Sustainable interior design is more than a trend - it's a responsibility toward our planet and future generations. Start by choosing furniture made from reclaimed or rapidly renewable materials like bamboo, cork, and recycled metal. Look for certifications like FSC (Forest Stewardship Council) when selecting wood products. Low-VOC paints and finishes improve indoor air quality while reducing environmental impact. Consider vintage and antique pieces that add character while reducing waste. Energy-efficient lighting, particularly LED fixtures, significantly reduces electricity consumption. Natural fiber textiles like organic cotton, hemp, and wool are biodegradable alternatives to synthetic materials. When possible, source materials locally to reduce transportation emissions and support your community's economy.",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "Lisa Green",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Sustainability",
            date: "February 28, 2024",
            readTime: "7 min read"
        },
        {
            id: 5,
            title: "Office Design for Productivity",
            excerpt: "Create a workspace that enhances focus and productivity with these design principles.",
            content: "Create a workspace that enhances focus and productivity with these design principles. A well-designed office space can significantly impact your work performance and overall well-being. Start with ergonomic furniture that supports good posture and reduces strain during long work sessions. Natural light is crucial for maintaining energy levels and reducing eye strain - position your desk near a window when possible. Choose a color scheme that promotes focus; blues and greens are known to enhance concentration, while pops of yellow can stimulate creativity. Keep your workspace organized with adequate storage solutions to minimize distractions. Add plants to improve air quality and create a more pleasant environment. Consider the acoustics of your space and add sound-absorbing materials if necessary to reduce noise distractions.",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "David Wilson",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Office Design",
            date: "February 20, 2024",
            readTime: "5 min read"
        },
        {
            id: 6,
            title: "Color Psychology in Interior Design",
            excerpt: "Understanding how colors affect mood and atmosphere in your living spaces.",
            content: "Understanding how colors affect mood and atmosphere in your living spaces. Color psychology plays a fundamental role in interior design, influencing our emotions, energy levels, and overall well-being. Warm colors like reds, oranges, and yellows create feelings of energy and warmth, making them perfect for social spaces like dining rooms and kitchens. Cool colors such as blues, greens, and purples promote calm and relaxation, ideal for bedrooms and study areas. Neutral colors provide a timeless backdrop that can be accented with bolder hues. Consider the size of your space when choosing colors - light colors can make small rooms feel larger, while darker shades can make large rooms feel more intimate. The amount of natural light in a room also affects how colors appear, so test paint samples in different lighting conditions before making final decisions.",
            image: "https://images.unsplash.com/photo-1615873968403-89e068629265?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            author: {
                name: "Rachel Martinez",
                avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            category: "Design Tips",
            date: "February 15, 2024",
            readTime: "8 min read"
        }
    ];

    const categories = ["All", "Kitchen Design", "Bedroom Design", "Living Room", "Office Design", "Sustainability", "Design Tips"];

    const filteredPosts = activeCategory === "All"
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory);

    return (
        <div className="pt-12 sm:pt-14">
            <SEO
                title="Interior Design Blog | Tips, Trends & Ideas | LIVINTINFRA"
                description="Discover the latest interior design trends, expert tips, and inspiration for your home. Read about kitchen design, bedroom styling, sustainable interiors, and more from LIVINTINFRA experts."
                keywords="interior design blog, home design tips, kitchen design trends, bedroom design ideas, sustainable interiors, color psychology, office design, interior design inspiration"
                ogImage="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            />
            {/* Hero Section - Mobile Optimized */}
            <section className="bg-gradient-to-r from-primary-900 to-teal-600 text-white py-6 sm:py-7 md:py-8">
                <div className="container-mobile">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-display font-bold mb-2 sm:mb-3 px-4">
                            Design Blog
                        </h1>
                        <p className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto leading-relaxed px-4">
                            Discover the latest trends, tips, and insights from the world of interior design.
                            Get inspired and learn from our expert team's experiences.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Category Filter - Mobile Responsive */}
            <section className="py-8 sm:py-12 bg-gray-50">
                <div className="container-mobile">
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-4 px-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 min-h-[44px] ${activeCategory === category
                                    ? 'bg-primary-900 text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Posts Grid - Mobile Responsive */}
            <section className="section-padding-mobile">
                <div className="container-mobile">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-0">
                        {filteredPosts.map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                                        <span className="bg-primary-900 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-4 sm:p-6">
                                    <div className="flex items-center text-xs sm:text-sm text-gray-500 mb-3">
                                        <span>{post.date}</span>
                                        <span className="mx-2">•</span>
                                        <span>{post.readTime}</span>
                                    </div>

                                    <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                                        {post.title}
                                    </h2>

                                    <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <img
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                className="w-6 sm:w-8 h-6 sm:h-8 rounded-full"
                                                loading="lazy"
                                            />
                                            <span className="text-xs sm:text-sm font-medium text-gray-700">
                                                {post.author.name}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => openBlogModal(post)}
                                            className="text-primary-900 hover:text-primary-800 font-semibold text-xs sm:text-sm transition-colors min-h-[40px] px-2 py-1.5"
                                        >
                                            View Article
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {filteredPosts.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12"
                        >
                            <p className="text-gray-500 text-sm">No blog posts found in this category.</p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Blog Modal - Mobile Optimized */}
            <AnimatePresence>
                {selectedBlogPost && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedBlogPost(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="modal-mobile bg-white rounded-xl sm:rounded-2xl max-h-[90vh] overflow-y-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="relative">
                                <img
                                    src={selectedBlogPost.image}
                                    alt={selectedBlogPost.title}
                                    className="w-full h-64 sm:h-80 object-cover"
                                />
                                <div className="absolute top-4 right-4">
                                    <button
                                        onClick={closeBlogModal}
                                        className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
                                    >
                                        <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-primary-900">
                                        {selectedBlogPost.category}
                                    </span>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6 sm:p-8 max-h-[calc(90vh-16rem)] overflow-y-auto">
                                {/* Article Header */}
                                <div className="mb-4">
                                    <h1 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                                        {selectedBlogPost.title}
                                    </h1>

                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center text-xs text-gray-500">
                                            <span>{selectedBlogPost.date}</span>
                                            <span className="mx-2">•</span>
                                            <span>{selectedBlogPost.readTime}</span>
                                        </div>

                                        {selectedBlogPost.tags && (
                                            <div className="flex gap-2">
                                                {selectedBlogPost.tags.map((tag, index) => (
                                                    <span key={index} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Author Info */}
                                    {selectedBlogPost.author && (
                                        <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-lg">
                                            <img
                                                src={selectedBlogPost.author.avatar || "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"}
                                                alt={selectedBlogPost.author.name}
                                                className="w-10 h-10 rounded-full object-cover mr-3"
                                            />
                                            <div>
                                                <div className="font-semibold text-sm text-gray-900">{selectedBlogPost.author.name}</div>
                                                <div className="text-xs text-gray-600">Interior Designer</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Article Content */}
                                <div className="prose prose-sm max-w-none">
                                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                                        {selectedBlogPost.fullContent || selectedBlogPost.content}
                                    </div>
                                </div>

                                {/* Article Footer */}
                                <div className="mt-6 pt-4 border-t border-gray-200">
                                    <div className="flex items-center justify-between">
                                        <div className="text-xs text-gray-500">
                                            Share this article:
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="text-gray-400 hover:text-blue-600 transition-colors">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                                </svg>
                                            </button>
                                            <button className="text-gray-400 hover:text-blue-800 transition-colors">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98a8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                                                </svg>
                                            </button>
                                            <button className="text-gray-400 hover:text-blue-600 transition-colors">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Call to Action */}
                                <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-teal-50 rounded-lg">
                                    <h3 className="text-base font-semibold text-primary-900 mb-1.5">Ready to Transform Your Space?</h3>
                                    <p className="text-xs text-primary-700 mb-3">Get expert design advice and bring your vision to life with our professional interior design services.</p>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <a href="/consultation" className="btn-primary text-center text-xs">
                                            Schedule Consultation
                                        </a>
                                        <a href="/contact" className="btn-outline text-center text-xs">
                                            Contact Us
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Blog;