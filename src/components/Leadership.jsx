import { motion } from 'framer-motion';
import { FaLinkedin } from 'react-icons/fa';

const leaders = [
    {
        name: 'Priyank Kohli',
        accentColor: 'bg-primary',
        linkedIn: 'https://www.linkedin.com/in/priyank-kohli/',
        bio: 'Possessing over 9 years of multifaceted expertise in performance marketing and analytics, cultivated through pivotal roles at industry leaders such as Reliance Retail Ventures, Farida Gupta, Stage3, and ET Medialabs.',
        quote: '"Every campaign is a custom strategy, optimized relentlessly for maximum impact."',
    },
    {
        name: 'Nitin Aggarwal',
        accentColor: 'bg-warm-ochre',
        linkedIn: 'https://www.linkedin.com/in/nitinagg96/',
        bio: 'An alumnus of IIT-BHU, bringing 4 years of rich and results-oriented experience in performance marketing and analytics, honed through strategic roles at ET Medialabs, INDmoney, and other high-growth ventures.',
        quote: '"Data tells the story, but insights drive the growth."',
    },
];

export default function Leadership() {
    return (
        <section className="py-32 bg-background-subtle" aria-labelledby="leadership-heading">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="inline-block px-4 py-2 brutal-border-2 bg-white text-black text-xs font-black uppercase tracking-widest mb-6">
                        Leadership
                    </span>
                    <h2 id="leadership-heading" className="text-4xl font-black text-black mb-8 uppercase tracking-tight">
                        We Don't Just Run Ads. We Engineer Growth.
                    </h2>
                    <p className="max-w-3xl mx-auto text-text-muted mb-16 font-medium text-lg">
                        Founded by industry veterans with 100+ Crores of ad budget management
                        experience. We bring unparalleled expertise from leading companies to help
                        digital-first brands scale profitably.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.2 }}
                    className="grid md:grid-cols-2 gap-8 text-left"
                >
                    {leaders.map((leader) => (
                        <motion.article
                            key={leader.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="card-brutal p-8 relative"
                        >
                            {/* Accent bar */}
                            <div className={`absolute top-0 left-0 w-full h-2 ${leader.accentColor}`}></div>

                            <div className="pt-4">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-2xl font-black text-black uppercase">{leader.name}</h3>
                                    <a
                                        href={leader.linkedIn}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 brutal-border bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                                        aria-label={`${leader.name}'s LinkedIn profile`}
                                    >
                                        <FaLinkedin className="text-lg" />
                                    </a>
                                </div>
                                <p className="text-text-muted mb-6 font-medium leading-relaxed">{leader.bio}</p>
                                <p className={`font-black italic text-lg ${leader.accentColor === 'bg-primary' ? 'text-primary' : 'text-warm-ochre'}`}>
                                    {leader.quote}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
