import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ASSETS } from "../lib/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * How It Works — Pin section, translate inner row horizontally.
 */
export default function HowItWorks() {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();
            mm.add("(min-width: 768px)", () => {
                const track = trackRef.current;
                if (!track) return;
                const distance = track.scrollWidth - window.innerWidth + 64;
                gsap.to(track, {
                    x: -distance,
                    ease: "none",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top top",
                        end: () => `+=${distance + 200}`,
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="how"
            ref={containerRef}
            data-testid="how-section"
            className="relative py-24 md:py-0 md:h-screen z-10 overflow-hidden"
        >
            <div className="md:h-full md:flex md:flex-col md:justify-center">
                <div className="max-w-7xl mx-auto px-6 md:px-10 mb-10 md:mb-12">
                    <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                        How it works
                    </p>
                    <h2
                        data-testid="how-heading"
                        className="font-display text-4xl sm:text-5xl lg:text-6xl mt-3 font-bold leading-[1]"
                    >
                        Three steps.{" "}
                        <span className="text-accent-gradient">
                            Zero friction.
                        </span>
                    </h2>
                </div>

                <div
                    ref={trackRef}
                    className="flex gap-6 md:gap-10 px-6 md:px-16 will-change-transform"
                >
                    {ASSETS.howItWorks.map((s, i) => (
                        <motion.article
                            key={s.step}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: i * 0.05 }}
                            data-testid={`how-step-${i}`}
                            className="shrink-0 w-[88vw] sm:w-[520px] md:w-[640px] rounded-3xl glass overflow-hidden"
                        >
                            <div className="relative h-72 md:h-80 overflow-hidden">
                                <img
                                    src={s.image}
                                    alt={s.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                                <span className="absolute top-5 left-5 font-mono text-xs px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
                                    Step {s.step}
                                </span>
                            </div>
                            <div className="p-7 md:p-8">
                                <h3 className="font-display text-2xl md:text-3xl font-semibold">
                                    {s.title}
                                </h3>
                                <p className="text-white/65 mt-3 text-base">
                                    {s.desc}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                    {/* trailing breathing room */}
                    <div className="shrink-0 w-16 md:w-32" />
                </div>
            </div>
        </section>
    );
}
