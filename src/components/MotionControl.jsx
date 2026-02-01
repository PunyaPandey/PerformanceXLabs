import { useState, useEffect } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function MotionControl() {
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) {
            document.body.classList.add('animations-paused');
        } else {
            document.body.classList.remove('animations-paused');
        }
    }, [isPaused]);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <button
                onClick={() => setIsPaused(!isPaused)}
                className="w-12 h-12 rounded-full bg-black text-white brutal-border-2 border-white flex items-center justify-center hover:bg-primary transition-colors focus:outline-none focus:ring-4 focus:ring-primary/50 shadow-lg"
                aria-label={isPaused ? "Resume Animations" : "Pause Animations"}
                aria-pressed={isPaused}
            >
                <AnimatePresence mode="wait">
                    {isPaused ? (
                        <motion.div
                            key="play"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            <FaPlay size={14} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="pause"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                        >
                            <FaPause size={14} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </button>
        </div>
    );
}
