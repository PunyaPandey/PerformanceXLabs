import { motion } from 'framer-motion';

export default function DataSection() {
    return (
        <section className="py-24 bg-white relative" aria-labelledby="data-heading">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                <motion.h2
                    id="data-heading"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-5xl font-black text-black mb-10 uppercase tracking-tight"
                >
                    Turning Data into <span className="text-primary">Measurable</span> Calm
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex flex-wrap justify-center gap-6 mb-16"
                >
                    {['Data-Driven Insights', 'PnL Focused Optimization', 'Transparent KPIs'].map((item, i) => (
                        <div
                            key={item}
                            className={`px-5 py-3 brutal-border-2 text-sm font-bold text-black uppercase tracking-wider ${i === 0 ? 'bg-primary text-white' : i === 1 ? 'bg-warm-ochre text-white' : 'bg-black text-white'
                                }`}
                        >
                            {item}
                        </div>
                    ))}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-3xl mx-auto text-text-muted text-lg md:text-xl leading-relaxed font-medium"
                >
                    While you focus on creating incredible products, we do the refined work of
                    acquiring <strong className="text-primary font-black">NEW</strong> customers
                    while nurturing existing ones with precision and care.
                </motion.p>
            </div>
        </section>
    );
}
