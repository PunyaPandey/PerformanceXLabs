export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-black py-16" role="contentinfo">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3" aria-label="PerformanceX Labs Home">
                        <div className="w-12 h-12 bg-primary border-3 border-white flex items-center justify-center text-white font-serif italic text-xl" style={{ border: '3px solid white' }}>
                            P
                        </div>
                        <span className="font-black text-xl tracking-tight text-white uppercase">
                            PerformanceX Labs
                        </span>
                    </a>

                    {/* Copyright */}
                    <div className="text-sm text-white/70 text-center md:text-right space-y-2 font-medium">
                        <p>© {currentYear} PerformanceX Labs. All rights reserved.</p>
                        <p className="font-black text-primary uppercase tracking-wider">
                            We Don't Just Run Ads. We Engineer Growth.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
