import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ASSETS } from "../lib/content";

gsap.registerPlugin(ScrollTrigger);

/**
 * Features — Scroll-telling.
 * Desktop: section is tall (300vh). Inner stage is `sticky top-0 h-screen`.
 *   GSAP drives image/step activation as user scrolls through the section.
 * Mobile: stacked cards.
 */
export default function Features() {
    const sectionRef = useRef(null);
    const stepsRef = useRef([]);
    const imagesRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // initial state — first image visible
            imagesRef.current.forEach((img, i) => {
                if (!img) return;
                gsap.set(img, {
                    autoAlpha: i === 0 ? 1 : 0,
                    scale: i === 0 ? 1 : 0.94,
                    y: i === 0 ? 0 : 20,
                });
            });
            stepsRef.current.forEach((el, i) => {
                if (!el) return;
                gsap.set(el, { opacity: i === 0 ? 1 : 0.4 });
            });

            let lastIdx = 0;
            const activate = (idx) => {
                if (idx === lastIdx) return;
                lastIdx = idx;
                imagesRef.current.forEach((img, i) => {
                    if (!img) return;
                    gsap.to(img, {
                        autoAlpha: i === idx ? 1 : 0,
                        scale: i === idx ? 1 : 0.94,
                        y: i === idx ? 0 : 20,
                        duration: 0.55,
                        ease: "power3.out",
                        overwrite: "auto",
                    });
                });
                stepsRef.current.forEach((el, i) => {
                    if (!el) return;
                    gsap.to(el, {
                        opacity: i === idx ? 1 : 0.4,
                        duration: 0.3,
                        overwrite: "auto",
                    });
                });
            };

            const mm = gsap.matchMedia();
            mm.add("(min-width: 1024px)", () => {
                const trigger = ScrollTrigger.create({
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    onUpdate: (self) => {
                        const total = ASSETS.features.length;
                        const idx = Math.min(
                            total - 1,
                            Math.max(0, Math.floor(self.progress * total)),
                        );
                        activate(idx);
                    },
                });
                // sync state on init
                requestAnimationFrame(() => {
                    if (!trigger) return;
                    const total = ASSETS.features.length;
                    const idx = Math.min(
                        total - 1,
                        Math.max(0, Math.floor(trigger.progress * total)),
                    );
                    lastIdx = -1;
                    activate(idx);
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="features"
            ref={sectionRef}
            data-testid="features-section"
            className="relative z-10 lg:h-[300vh]"
        >
            {/* Mobile: stacked cards (no pinning) */}
            <div className="lg:hidden py-20 px-6">
                <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                    Why Vertex
                </p>
                <h2
                    data-testid="features-heading"
                    className="font-display text-4xl mt-3 leading-[1] font-bold"
                >
                    Three surfaces.{" "}
                    <span className="text-accent-gradient">One vertex.</span>
                </h2>
                <p className="mt-5 text-white/55 text-base">
                    Wallet, exchange and yield — engineered as one fluid
                    product.
                </p>
                <div className="flex flex-col gap-6 mt-10">
                    {ASSETS.features.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.6, delay: i * 0.05 }}
                            className="rounded-3xl overflow-hidden glass"
                        >
                            <img
                                src={f.image}
                                alt={f.title}
                                className="w-full h-56 object-cover"
                            />
                            <div className="p-6">
                                <div
                                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono"
                                    style={{
                                        color: f.accent,
                                        background: `${f.accent}1F`,
                                        border: `1px solid ${f.accent}66`,
                                    }}
                                >
                                    {f.tagline}
                                </div>
                                <h3 className="font-display text-2xl mt-3 font-semibold">
                                    {f.title}
                                </h3>
                                <p className="text-white/65 mt-2 text-sm">
                                    {f.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Desktop: sticky stage that lasts for the full section height */}
            <div className="hidden lg:block sticky top-0 h-screen overflow-hidden">
                <div className="h-full max-w-7xl mx-auto px-10 grid grid-cols-12 gap-16 items-center">
                    {/* Left text */}
                    <div className="col-span-5">
                        <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                            Why Vertex
                        </p>
                        <h2
                            className="font-display text-5xl xl:text-6xl mt-3 leading-[1] font-bold"
                            data-testid="features-heading-desktop"
                        >
                            Three surfaces.{" "}
                            <span className="text-accent-gradient">
                                One vertex.
                            </span>
                        </h2>
                        <p className="mt-5 text-white/55 max-w-md text-lg">
                            Wallet, exchange and yield — engineered as one
                            fluid product. Scroll to walk through what each
                            surface does and why it matters.
                        </p>

                        <div className="mt-10 flex flex-col gap-4">
                            {ASSETS.features.map((f, i) => (
                                <div
                                    key={f.title}
                                    ref={(el) => (stepsRef.current[i] = el)}
                                    data-testid={`feature-step-${i}`}
                                    className="flex items-start gap-4"
                                >
                                    <div
                                        className="font-mono text-xs px-2.5 py-1 rounded-full"
                                        style={{
                                            color: f.accent,
                                            background: `${f.accent}1A`,
                                            border: `1px solid ${f.accent}55`,
                                        }}
                                    >
                                        0{i + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-display text-xl font-semibold">
                                            {f.title}
                                        </h4>
                                        <div className="text-xs font-mono text-white/50 mt-0.5">
                                            {f.tagline}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right image stage */}
                    <div className="col-span-7 relative h-[560px]">
                        {ASSETS.features.map((f, i) => (
                            <div
                                key={f.title}
                                ref={(el) => (imagesRef.current[i] = el)}
                                className="absolute inset-0 rounded-3xl overflow-hidden glass"
                                data-testid={`feature-image-${i}`}
                            >
                                <img
                                    src={f.image}
                                    alt={f.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <div
                                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono"
                                        style={{
                                            color: f.accent,
                                            background: `${f.accent}1F`,
                                            border: `1px solid ${f.accent}66`,
                                        }}
                                    >
                                        {f.tagline}
                                    </div>
                                    <h3 className="font-display text-3xl xl:text-4xl mt-3 font-semibold">
                                        {f.title}
                                    </h3>
                                    <p className="text-white/75 mt-2 max-w-md">
                                        {f.desc}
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
