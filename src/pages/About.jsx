import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="pt-20">
            {/* Секция Hero */}
            <div className="relative h-[400px] flex items-center justify-center bg-gray-900">
                <div className="absolute inset-0 opacity-50">
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="About J-J Phuket"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="relative z-10 text-center px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
                    >
                        About J-J Phuket
                    </motion.h1>
                    <p className="text-white/80 text-lg max-w-2xl mx-auto">
                        Redefining luxury real estate in Thailand's most prestigious destination.
                    </p>
                </div>
            </div>

            {/* Секция контента */}
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Story</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Founded with a passion for architectural excellence and tropical living, J-J Phuket has become the premier boutique agency for luxury properties on the island. We believe that a home is more than just a structure; it's a sanctuary that reflects your lifestyle and aspirations.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            with years of local expertise and a curated portfolio of exclusive villas and condominiums, we guide our clients through every step of the acquisition process, ensuring transparency, integrity, and personalized service.
                        </p>
                    </div>
                    <div className="bg-gray-100 h-[400px] rounded-lg overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Interior Design"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="mt-24 text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-serif font-bold text-primary mb-6">Our Mission</h2>
                    <p className="text-xl text-gray-500 italic font-serif">
                        "To connect discerning buyers with exceptional properties that inspire and elevate the everyday living experience in Phuket."
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
