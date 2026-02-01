import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        id: 1,
        title: "Let's Know Each Other",
        content:
            'We start by understanding your digital journey so far, your key blockers and business objectives. This enables us to make your Audit ROI positive for your time.',
    },
    {
        id: 2,
        title: 'Comprehensive Account Audit',
        content:
            'Our team conducts a thorough analysis of your existing ad accounts, identifying inefficiencies, opportunities, and areas for optimization across all platforms.',
    },
    {
        id: 3,
        title: 'Strategy Session',
        content:
            'We present our findings and propose a tailored strategy aligned with your business goals, budget, and timeline. This is a collaborative session.',
    },
    {
        id: 4,
        title: 'Digital Take Off',
        content:
            'Once aligned, we launch the campaigns with meticulous execution. Our team continuously monitors, tests, and refines to maximize your ROI.',
    },
];

export default function Process() {
    const containerRef = useRef(null);
    const stepsRef = useRef([]);

    useGSAP(
        () => {
            const steps = stepsRef.current;

            // Pin the left side (header) while scrolling through steps
            ScrollTrigger.create({
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                pin: '.process-header',
                scrub: true,
            });

            // Animate each step entering the viewport
            steps.forEach((step, index) => {
                gsap.fromTo(
                    step,
                    {
                        opacity: 0,
                        x: 100,
                        scale: 0.9,
                    },
                    {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: step,
                            start: 'top 80%',
                            end: 'top 50%',
                            scrub: 1,
                            toggleActions: 'play none none reverse',
                        },
                    }
                );
            });

            // Connecting line animation
            gsap.fromTo('.connecting-line',
                { height: '0%' },
                {
                    height: '100%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.steps-container',
                        start: 'top center',
                        end: 'bottom center',
                        scrub: true,
                    }
                }
            );
        },
        { scope: containerRef }
    );

    return (
        <section
            ref={containerRef}
            id="process"
            className="py-32 bg-white relative overflow-hidden"
            aria-labelledby="process-heading"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row gap-16 relative">
                {/* Left Side: Sticky Header */}
                <div className="lg:w-1/3 process-header h-fit pt-10">
                    <span className="inline-block px-4 py-2 brutal-border-2 bg-black text-white text-xs font-black uppercase tracking-widest mb-6">
                        Our Process
                    </span>
                    <h2 id="process-heading" className="text-4xl lg:text-5xl font-black text-black mb-6 uppercase tracking-tight leading-none">
                        Simple.<br />Transparent.<br /><span className="text-primary">Effective.</span>
                    </h2>
                    <p className="text-text-muted font-medium text-lg max-w-sm">
                        We follow a robust and efficient framework. Just 4 steps to transform your growth trajectory.
                    </p>
                </div>

                {/* Right Side: Scrollytelling Steps */}
                <div className="lg:w-2/3 steps-container relative pl-8 border-l-2 border-border-soft">
                    {/* Animated Progress Line */}
                    <div className="connecting-line absolute left-[-2px] top-0 w-[2px] bg-primary z-10" />

                    <div className="space-y-24 py-10">
                        {steps.map((step, index) => (
                            <div
                                key={step.id}
                                ref={(el) => (stepsRef.current[index] = el)}
                                className="relative pl-8"
                            >
                                {/* Step Marker */}
                                <div className="absolute left-[-2.6rem] top-0 w-12 h-12 rounded-full bg-white brutal-border-2 flex items-center justify-center font-black z-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black">
                                    {step.id}
                                </div>

                                {/* Content Card */}
                                <div className="brutal-border bg-white p-8 brutal-shadow hover:translate-x-2 transition-transform duration-300 card-brutal">
                                    <h3 className="text-2xl font-black text-black uppercase mb-4">
                                        {step.title}
                                    </h3>
                                    <p className="text-text-muted font-medium leading-relaxed">
                                        {step.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
