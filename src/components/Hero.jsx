import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
    return (
        <section
            className="relative pt-36 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-background-light"
            aria-labelledby="hero-heading"
        >
            {/* Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[700px] h-[700px] energetic-gradient movement-shape opacity-50"></div>
                <div
                    className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-warm-ochre/20 rounded-full blur-[80px] movement-shape opacity-40"
                    style={{ animationDelay: '-5s' }}
                ></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center z-10">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-3 px-5 py-3 brutal-border-2 bg-white brutal-shadow-sm text-black text-xs font-black uppercase tracking-widest mb-10"
                >
                    <span className="w-2 h-2 bg-primary animate-pulse"></span>
                    Trusted by India's Leading Brands
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    id="hero-heading"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-sans font-black text-black tracking-tight mb-8 leading-[1.05] uppercase"
                >
                    Engineering <em className="text-primary not-italic">Real</em>
                    <br className="hidden md:block" />
                    Business Growth
                </motion.h1>

                {/* Sub-heading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-text-muted font-medium leading-relaxed"
                >
                    We move beyond aggressive tactics to build sustainable, data-driven
                    performance marketing strategies for brands that value longevity.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 flex flex-col sm:flex-row justify-center gap-6"
                >
                    <a href="#contact" className="btn-brutal text-base">
                        Book a Free Audit
                        <FaArrowRight />
                    </a>
                    <a href="#services" className="btn-brutal-outline text-base">
                        Explore Services
                    </a>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
                >
                    <div className="p-6 brutal-border bg-white brutal-shadow-sm brutal-hover">
                        <div className="text-3xl md:text-4xl font-black text-black mb-2">
                            ₹100<span className="text-primary">+</span>Cr
                        </div>
                        <div className="text-xs text-text-muted uppercase tracking-widest font-bold">
                            Ad Spends Managed
                        </div>
                    </div>
                    <div className="p-6 brutal-border bg-white brutal-shadow-sm brutal-hover">
                        <div className="text-3xl md:text-4xl font-black text-black mb-2">
                            9<span className="text-primary">+</span>
                        </div>
                        <div className="text-xs text-text-muted uppercase tracking-widest font-bold">
                            Years Experience
                        </div>
                    </div>
                    <div className="col-span-2 md:col-span-2 p-6 brutal-border bg-primary brutal-shadow text-white">
                        <blockquote className="text-sm font-medium italic">
                            "PerformanceX brought clarity to our chaotic ad spend. Highly recommended."
                        </blockquote>
                        <cite className="text-xs mt-2 block opacity-80 not-italic font-bold uppercase tracking-wider">— Startup Founder</cite>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
