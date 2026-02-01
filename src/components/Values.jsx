import { motion } from 'framer-motion';
import { FaChartBar, FaBolt, FaBrain } from 'react-icons/fa';

const values = [
    {
        icon: <FaChartBar />,
        title: 'Data Driven',
        description:
            'Decisions are based on clean stitched data ensuring optimum results, not guesswork.',
        bgColor: 'bg-primary',
    },
    {
        icon: <FaBolt />,
        title: 'Responsive',
        description:
            'Ads are made live promptly. We respect the speed of modern commerce.',
        bgColor: 'bg-warm-ochre',
    },
    {
        icon: <FaBrain />,
        title: 'Expert Team',
        description:
            "We don't palm you off to junior resources. Industry veterans on every account.",
        bgColor: 'bg-white',
    },
];

export default function Values() {
    return (
        <section className="py-32 bg-black text-white relative overflow-hidden" aria-labelledby="values-heading">
            {/* Background shape */}
            <div className="absolute top-0 right-0 w-1/2 h-full energetic-gradient opacity-20 rounded-l-full pointer-events-none blur-[100px]"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="inline-block px-4 py-2 border-2 border-white text-white text-xs font-black uppercase tracking-widest mb-6">
                        Our Values
                    </span>
                    <h2 id="values-heading" className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                        Trust built on <span className="text-primary">Transparency</span>
                    </h2>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.15 }}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {values.map((value) => (
                        <motion.article
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-8 border-3 border-white bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
                            style={{ border: '3px solid white' }}
                        >
                            <div
                                className={`w-16 h-16 flex items-center justify-center mb-6 text-2xl ${value.bgColor === 'bg-white'
                                        ? 'bg-white text-black border-3 border-black'
                                        : `${value.bgColor} text-white border-3 border-white`
                                    }`}
                                style={{ border: value.bgColor === 'bg-white' ? '3px solid black' : '3px solid white' }}
                            >
                                {value.icon}
                            </div>
                            <h3 className="text-2xl font-black mb-4 uppercase">{value.title}</h3>
                            <p className="text-white/70 font-medium">{value.description}</p>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
