import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ASSETS } from "../lib/content";
import { toast, Toaster } from "sonner";

export default function CTA() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const yLogo = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const rotLogo = useTransform(scrollYProgress, [0, 1], [-30, 30]);

    const [email, setEmail] = useState("");

    const submit = (e) => {
        e.preventDefault();
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email.trim())) {
            toast.error("Please enter a valid email.");
            return;
        }
        toast.success("You're on the list. We'll be in touch.");
        setEmail("");
    };

    return (
        <section
            id="cta"
            ref={ref}
            data-testid="cta-section"
            className="relative py-24 md:py-32 z-10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="relative rounded-[2.25rem] overflow-hidden glass-strong p-10 md:p-16 lg:p-20">
                    {/* Decorative gradient blobs */}
                    <div className="pointer-events-none absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full bg-[#FF5B22]/30 blur-[120px]" />
                    <div className="pointer-events-none absolute -bottom-40 -right-40 w-[480px] h-[480px] rounded-full bg-[#00D2D3]/25 blur-[120px]" />

                    {/* Floating logo */}
                    <motion.img
                        src={ASSETS.logo}
                        alt="Vertex"
                        style={{ y: yLogo, rotate: rotLogo }}
                        className="hidden md:block absolute -right-10 top-1/2 -translate-y-1/2 w-[360px] opacity-90 drop-shadow-[0_30px_80px_rgba(217,38,169,0.45)]"
                    />

                    <div className="relative max-w-2xl">
                        <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/60">
                            Get Vertex
                        </p>
                        <h2
                            data-testid="cta-heading"
                            className="font-display text-4xl sm:text-5xl lg:text-6xl mt-3 font-bold leading-[1]"
                        >
                            Move first.{" "}
                            <span className="text-accent-gradient">
                                Move on Vertex.
                            </span>
                        </h2>
                        <p className="mt-5 text-white/65 text-base md:text-lg max-w-lg">
                            Join the waitlist. We'll send your invite the moment
                            your region opens.
                        </p>

                        <form
                            onSubmit={submit}
                            data-testid="cta-form"
                            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg"
                        >
                            <input
                                type="text"
                                inputMode="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@firm.com"
                                data-testid="cta-email-input"
                                className="flex-1 px-5 py-4 rounded-full bg-white/[0.04] border border-white/10 text-white placeholder:text-white/35 focus:border-[#00D2D3] focus:bg-white/[0.06] outline-none transition"
                                aria-label="Email"
                            />
                            <button
                                type="submit"
                                data-testid="cta-submit"
                                className="btn-primary px-6 py-4 rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap"
                            >
                                Join waitlist
                                <ArrowUpRight size={18} />
                            </button>
                        </form>

                        <p className="mt-4 text-xs text-white/40 font-mono">
                            No spam. Unsubscribe in one click.
                        </p>
                    </div>
                </div>
            </div>
            <Toaster
                theme="dark"
                position="bottom-right"
                richColors
                toastOptions={{
                    style: {
                        background: "rgba(22,20,35,0.92)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#fff",
                        backdropFilter: "blur(20px)",
                    },
                }}
            />
        </section>
    );
}
