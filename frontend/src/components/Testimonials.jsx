import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { ASSETS } from "../lib/content";

export default function Testimonials() {
    return (
        <section
            id="testimonials"
            data-testid="testimonials-section"
            className="relative py-24 md:py-32 z-10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex items-end justify-between flex-wrap gap-6 mb-12 md:mb-16">
                    <div>
                        <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                            Trusted by operators
                        </p>
                        <h2
                            data-testid="testimonials-heading"
                            className="font-display text-4xl sm:text-5xl lg:text-6xl mt-3 font-bold leading-[1]"
                        >
                            Words from the{" "}
                            <span className="text-accent-gradient">
                                tape watchers
                            </span>
                            .
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {ASSETS.testimonials.map((t, i) => (
                        <motion.figure
                            key={t.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ duration: 0.6, delay: i * 0.08 }}
                            data-testid={`testimonial-${i}`}
                            className="rounded-3xl glass p-7 md:p-8 flex flex-col justify-between hover:bg-white/[0.06] transition-colors"
                        >
                            <Quote
                                className="text-[#FF5B22]"
                                size={28}
                                strokeWidth={2}
                            />
                            <blockquote className="mt-5 text-base md:text-lg text-white/85 leading-relaxed">
                                "{t.quote}"
                            </blockquote>
                            <figcaption className="mt-7 flex items-center gap-3">
                                <img
                                    src={t.avatar}
                                    alt={t.name}
                                    className="w-11 h-11 rounded-full object-cover border border-white/15"
                                />
                                <div>
                                    <div className="font-display font-semibold">
                                        {t.name}
                                    </div>
                                    <div className="text-xs text-white/50 font-mono">
                                        {t.role}
                                    </div>
                                </div>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
