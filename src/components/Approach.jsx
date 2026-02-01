import { motion } from 'framer-motion';
import { FaSpa, FaChartLine, FaUsers } from 'react-icons/fa';

const approaches = [
    {
        icon: <FaSpa className="text-3xl" />,
        title: 'Focused Impact',
        bgColor: 'bg-primary',
        items: ['Low Projects : Resource Ratio', 'Dedicated personalized attention'],
    },
    {
        icon: <FaChartLine className="text-3xl" />,
        title: 'Data Clarity',
        bgColor: 'bg-warm-ochre',
        items: ['Optimized for Business Goals', 'Transparency and measurable results'],
    },
    {
        icon: <FaUsers className="text-3xl" />,
        title: 'Client Centric',
        bgColor: 'bg-black',
        items: ['Unique custom strategy per client', 'Full funnel sustainable marketing'],
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Approach() {
    return (
        <section
            id="approach"
            className="py-32 bg-background-subtle relative overflow-hidden"
            aria-labelledby="approach-heading"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-20"
                >
                    <span className="inline-block px-4 py-2 brutal-border-2 bg-primary text-white text-xs font-black uppercase tracking-widest mb-6">
                        Our Philosophy
                    </span>
                    <h2 id="approach-heading" className="text-4xl md:text-5xl font-black text-black mb-6 uppercase tracking-tight">
                        The PerformanceX Difference
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto text-lg font-medium">
                        We bring a unique combination of experience, expertise, and a balanced
                        approach that sets us apart.
                    </p>
                </motion.div>

                {/* Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {approaches.map((item) => (
                        <motion.article
                            key={item.title}
                            variants={itemVariants}
                            className="card-brutal p-8"
                        >
                            <div
                                className={`w-16 h-16 brutal-border flex items-center justify-center mb-6 text-white ${item.bgColor}`}
                            >
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-black text-black mb-4 uppercase">{item.title}</h3>
                            <ul className="space-y-3 text-text-muted font-medium">
                                {item.items.map((text) => (
                                    <li key={text} className="flex items-start gap-3">
                                        <span className={`w-2 h-2 mt-2 ${item.bgColor}`}></span>
                                        {text}
                                    </li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
