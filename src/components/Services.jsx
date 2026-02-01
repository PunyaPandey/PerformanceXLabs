import { motion } from 'framer-motion';
import {
    FaInstagram,
    FaFacebook,
    FaGoogle,
    FaLinkedin,
    FaAmazon,
    FaShoppingBag,
    FaMobileAlt,
    FaStore,
    FaUserPlus,
    FaCheckCircle,
    FaChartArea,
    FaSearchDollar,
} from 'react-icons/fa';

const services = [
    {
        icon: <FaShoppingBag />,
        title: 'E-commerce',
        bgColor: 'bg-primary',
        items: [
            'LTV : CAC ratio optimization',
            'Full funnel Acquisition & Retention',
            'Inventory-backed optimization',
        ],
    },
    {
        icon: <FaMobileAlt />,
        title: 'App Ecosystem',
        bgColor: 'bg-warm-ochre',
        items: ['Optimized for engaged opens', 'Acquisition and Retention Strategies'],
    },
    {
        icon: <FaStore />,
        title: 'Retail and Events',
        bgColor: 'bg-black',
        items: ['Channel specific footfall strategies', 'Omni-channel impact campaigns'],
    },
    {
        icon: <FaUserPlus />,
        title: 'Lead Generation',
        bgColor: 'bg-primary',
        items: ['Quality lead optimization (MQL/SQL)', 'High Intent Audience Targeting'],
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
    return (
        <section id="services" className="py-32 bg-background-light" aria-labelledby="services-heading">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block px-4 py-2 brutal-border-2 bg-white text-black text-xs font-black uppercase tracking-widest mb-6">
                        Our Expertise
                    </span>
                    <h2 id="services-heading" className="text-4xl md:text-5xl font-black text-black mb-8 uppercase tracking-tight">
                        Comprehensive Growth Solutions
                    </h2>
                    <div className="flex justify-center gap-6 mb-16 flex-wrap text-3xl text-text-muted">
                        {[FaInstagram, FaFacebook, FaGoogle, FaLinkedin, FaAmazon].map((Icon, i) => (
                            <Icon key={i} className="hover:text-primary transition-colors cursor-pointer" />
                        ))}
                    </div>
                </motion.div>

                {/* Service Cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.1 }}
                    className="grid md:grid-cols-2 gap-8"
                >
                    {services.map((service) => (
                        <motion.article
                            key={service.title}
                            variants={cardVariants}
                            className="card-brutal p-8"
                        >
                            <div className="flex items-center gap-5 mb-6">
                                <div className={`w-14 h-14 brutal-border flex items-center justify-center text-white text-xl ${service.bgColor}`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-black text-black uppercase">{service.title}</h3>
                            </div>
                            <ul className="space-y-3 text-text-muted font-medium">
                                {service.items.map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <FaCheckCircle className="text-primary flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </motion.div>

                {/* Reporting Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-24"
                >
                    <div className="flex flex-col md:flex-row items-start gap-6 mb-12">
                        <div className="w-20 h-20 brutal-border bg-primary flex-shrink-0 flex items-center justify-center text-white text-4xl brutal-shadow-sm">
                            <FaChartArea />
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-black uppercase mb-3">
                                Automated Reporting Frameworks
                            </h3>
                            <p className="text-text-muted text-lg font-medium max-w-2xl">
                                We don't spend time downloading spreadsheets. We use automated custom
                                reports for deriving actionable insights that impact account performance.
                            </p>
                        </div>
                    </div>

                    {/* Real Campaign Data - Image Reports */}
                    <div className="space-y-8">
                        <div className="text-center mb-8">
                            <span className="inline-block px-4 py-2 brutal-border-2 bg-black text-white text-xs font-black uppercase tracking-widest">
                                Real Campaign Data
                            </span>
                        </div>

                        {/* Image Grid */}
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Format Performance Chart */}
                            <div className="brutal-border bg-white p-4 brutal-shadow-lg hover:translate-y-[-4px] transition-transform duration-300">
                                <div className="brutal-border-2 overflow-hidden">
                                    <img
                                        src="/chart-format-performance.jpg"
                                        alt="Format Performance - ROI and Spend by Placement and Creative Type"
                                        className="w-full h-auto object-contain"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <h5 className="font-black text-sm uppercase">Format Performance</h5>
                                    <span className="text-xs font-bold text-primary">ROI & Spend Analysis</span>
                                </div>
                            </div>

                            {/* Daily Trends Chart */}
                            <div className="brutal-border bg-white p-4 brutal-shadow-lg hover:translate-y-[-4px] transition-transform duration-300">
                                <div className="brutal-border-2 overflow-hidden">
                                    <img
                                        src="/chart-daily-trends.jpg"
                                        alt="Daily Business Performance - Shopify Revenue, Paid Spends, and Blended ROI"
                                        className="w-full h-auto object-contain"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <h5 className="font-black text-sm uppercase">Daily Business Trends</h5>
                                    <span className="text-xs font-bold text-green-700">Jan 18 - Jan 31</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-16 brutal-border bg-primary p-10 brutal-shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-start gap-6">
                            <div className="w-16 h-16 brutal-border bg-white flex-shrink-0 flex items-center justify-center text-primary text-3xl">
                                <FaSearchDollar />
                            </div>
                            <div className="text-white">
                                <h3 className="text-2xl font-black uppercase">
                                    Account Gaps & Opportunities
                                </h3>
                                <p className="text-white/90 mt-2 font-medium max-w-xl">
                                    Figuring out where your performance marketing strategy stands? Book a
                                    Free Ads Audit Strategy Session.
                                </p>
                            </div>
                        </div>
                        <a
                            href="#contact"
                            className="flex-shrink-0 px-8 py-4 brutal-border bg-white text-black font-black uppercase tracking-wide hover:bg-background-subtle transition-colors"
                        >
                            Book a Free Account Audit
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
