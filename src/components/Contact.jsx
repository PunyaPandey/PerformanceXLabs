import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-32 bg-background-light relative"
            aria-labelledby="contact-heading"
        >
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-block px-4 py-2 brutal-border-2 bg-primary text-white text-xs font-black uppercase tracking-widest mb-6">
                        Contact Us
                    </span>
                    <h2 id="contact-heading" className="text-4xl md:text-5xl font-black text-black mb-6 uppercase tracking-tight">
                        Ready to Scale with Confidence?
                    </h2>
                    <p className="text-text-muted text-lg font-medium max-w-2xl mx-auto">
                        PerformanceX Labs is here to help you navigate your growth. Let's start a
                        conversation.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 brutal-border bg-white p-10 brutal-shadow-lg"
                    >
                        <h3 className="text-2xl font-black text-black mb-8 uppercase">Get in Touch</h3>
                        <form className="space-y-6" action="#" method="POST">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        autoComplete="name"
                                        placeholder="Your name"
                                        className="input-brutal"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="mobile"
                                        className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                    >
                                        Mobile
                                    </label>
                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        autoComplete="tel"
                                        placeholder="Your mobile number"
                                        className="input-brutal"
                                    />
                                </div>
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    autoComplete="email"
                                    placeholder="yourname@company.com"
                                    className="input-brutal"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="company"
                                    className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                >
                                    Company
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    autoComplete="organization"
                                    placeholder="Your company name"
                                    className="input-brutal"
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="ad-spend"
                                    className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                >
                                    Monthly Ad Spend
                                </label>
                                <select id="ad-spend" name="ad-spend" className="input-brutal text-text-muted">
                                    <option value="">Select Monthly Ad Spend</option>
                                    <option value="1-5">₹1L - ₹5L</option>
                                    <option value="5-20">₹5L - ₹20L</option>
                                    <option value="20-50">₹20L - ₹50L</option>
                                    <option value="50+">₹50L+</option>
                                </select>
                            </div>
                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-xs font-black uppercase tracking-wider text-black mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    placeholder="Tell us about your growth goals..."
                                    className="input-brutal resize-none"
                                />
                            </div>
                            <button type="submit" className="btn-brutal w-full text-base">
                                Send Message
                                <FaArrowRight />
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-1 space-y-6"
                    >
                        {/* Email & Phone */}
                        <div className="brutal-border bg-white p-8 brutal-shadow">
                            <div className="flex items-start gap-5 mb-8">
                                <div className="w-12 h-12 brutal-border bg-primary flex items-center justify-center text-white text-lg">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <h4 className="font-black text-black mb-1 uppercase">Email</h4>
                                    <a
                                        href="mailto:Connect@performancexlabs.com"
                                        className="text-sm text-text-muted font-medium hover:text-primary transition-colors"
                                    >
                                        Connect@performancexlabs.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 brutal-border bg-black flex items-center justify-center text-white text-lg">
                                    <FaPhone />
                                </div>
                                <div>
                                    <h4 className="font-black text-black mb-1 uppercase">Phone</h4>
                                    <p className="text-sm text-text-muted font-medium">
                                        <a href="tel:+917837874188" className="hover:text-primary transition-colors block">
                                            +91 7837874188
                                        </a>
                                        <a href="tel:+919198817059" className="hover:text-primary transition-colors block">
                                            +91 9198817059
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="brutal-border bg-white p-8 brutal-shadow">
                            <div className="flex items-start gap-5">
                                <div className="w-12 h-12 brutal-border bg-warm-ochre flex items-center justify-center text-white text-lg">
                                    <FaMapMarkerAlt />
                                </div>
                                <address className="not-italic">
                                    <h4 className="font-black text-black mb-2 uppercase">Office Address</h4>
                                    <p className="text-sm text-text-muted font-medium leading-relaxed">
                                        3rd Floor, Innov8 Orchid Centre, Raghvendra Marg, Sector 53, Gurugram,
                                        Haryana, India - 122002
                                    </p>
                                </address>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
