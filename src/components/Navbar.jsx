import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

const navLinks = [
    { href: '#', label: 'Home' },
    { href: '#approach', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 glass-nav transition-all duration-300 ${isScrolled ? 'py-3' : 'py-4'
                }`}
            role="navigation"
            aria-label="Main navigation"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <a href="/" className="flex-shrink-0 flex items-center gap-3" aria-label="PerformanceX Labs Home">
                        <div className="w-12 h-12 bg-primary brutal-border brutal-shadow-sm flex items-center justify-center text-white font-serif italic text-2xl">
                            P
                        </div>
                        <span className="font-sans font-black text-xl tracking-tight text-black uppercase">
                            PerformanceX
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-bold text-black uppercase tracking-wider hover:text-primary transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                        <a
                            href="#contact"
                            className="btn-brutal text-sm"
                        >
                            Partner with us
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="w-12 h-12 brutal-border bg-white flex items-center justify-center hover:bg-background-subtle transition-colors"
                            aria-expanded={isOpen}
                            aria-controls="mobile-menu"
                            aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        >
                            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden py-6 space-y-4 border-t-3 border-black mt-4"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block text-base font-bold text-black uppercase tracking-wider hover:text-primary transition-colors py-2"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="btn-brutal w-full text-center text-sm mt-4"
                        >
                            Partner with us
                        </a>
                    </motion.div>
                )}
            </div>
        </nav>
    );
}
