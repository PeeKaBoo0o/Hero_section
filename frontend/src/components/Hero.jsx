import { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ASSETS } from "../lib/content";

/**
 * Hero — 3D isometric playful, mouse-parallax, scroll fade-out.
 */
export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    // Scroll-driven scale + fade
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

    // Mouse-driven parallax (normalized -0.5..0.5)
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.4 });
    const sy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.4 });

    const handleMouse = (e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        mx.set(px);
        my.set(py);
    };

    // Layer transforms
    const tx1 = useTransform(sx, (v) => v * -40);
    const ty1 = useTransform(sy, (v) => v * -40);
    const tx2 = useTransform(sx, (v) => v * 60);
    const ty2 = useTransform(sy, (v) => v * 60);
    const tx3 = useTransform(sx, (v) => v * -90);
    const ty3 = useTransform(sy, (v) => v * -90);
    const tx4 = useTransform(sx, (v) => v * 120);
    const ty4 = useTransform(sy, (v) => v * 120);
    const rotLogo = useTransform(sx, (v) => v * 24);

    return (
        <section
            id="top"
            ref={ref}
            data-testid="hero-section"
            onMouseMove={handleMouse}
            className="relative min-h-[100svh] w-full pt-32 md:pt-40 pb-12 overflow-hidden"
        >
            {/* Backdrop grid */}
            <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

            {/* Content + 3D scene */}
            <motion.div
                style={{ scale, opacity, y }}
                className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
                {/* Copy */}
                <div className="lg:col-span-6 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs md:text-sm text-white/80"
                        data-testid="hero-eyebrow"
                    >
                        <Sparkles size={14} className="text-[#00D2D3]" />
                        <span className="font-mono uppercase tracking-widest">
                            v3 · onchain, in motion
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 0.3,
                            duration: 0.9,
                            ease: [0.2, 0.8, 0.2, 1],
                        }}
                        data-testid="hero-headline"
                        className="font-display mt-5 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] leading-[0.95] font-bold"
                    >
                        Crypto,{" "}
                        <span className="text-accent-gradient">in motion.</span>
                        <br />
                        <span className="text-white/85">Built for </span>
                        <em className="not-italic font-display">humans.</em>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 0.7 }}
                        data-testid="hero-sub"
                        className="mt-6 text-base md:text-lg text-white/60 max-w-xl leading-relaxed"
                    >
                        A wallet, an exchange, and a yield engine — choreographed
                        into one cinematic surface. Self-custody by default.
                        Sub-second execution. Zero spreadsheet gymnastics.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.7 }}
                        className="mt-8 flex flex-wrap items-center gap-3"
                    >
                        <a
                            href="#cta"
                            data-testid="hero-cta-primary"
                            className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm md:text-base"
                        >
                            Get Vertex free
                            <ArrowUpRight size={18} />
                        </a>
                        <a
                            href="#how"
                            data-testid="hero-cta-secondary"
                            className="btn-ghost inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm md:text-base"
                        >
                            See how it works
                        </a>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="mt-10 flex items-center gap-6 text-xs md:text-sm text-white/45 font-mono uppercase tracking-widest"
                    >
                        <span>SOC 2 ready</span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span>Audited by 3</span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span>30+ chains</span>
                    </motion.div>
                </div>

                {/* 3D Scene */}
                <div className="lg:col-span-6 relative h-[420px] sm:h-[520px] lg:h-[620px]">
                    {/* Soft glow blobs */}
                    <div className="absolute -inset-10 pointer-events-none">
                        <div className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-[#FF5B22]/20 blur-3xl" />
                        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[#00D2D3]/20 blur-3xl" />
                        <div className="absolute top-1/2 right-1/3 w-60 h-60 rounded-full bg-[#D926A9]/15 blur-3xl" />
                    </div>

                    {/* Center Vertex sphere */}
                    <motion.div
                        style={{ x: tx1, y: ty1, rotate: rotLogo }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <motion.img
                            src={ASSETS.logo}
                            alt="Vertex sphere"
                            data-testid="hero-logo-sphere"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                duration: 1.2,
                                ease: [0.2, 0.8, 0.2, 1],
                                delay: 0.4,
                            }}
                            className="w-[300px] sm:w-[380px] lg:w-[460px] drop-shadow-[0_30px_80px_rgba(217,38,169,0.35)]"
                        />
                        {/* Slow rotation halo */}
                        <motion.div
                            className="absolute inset-0 flex items-center justify-center pointer-events-none"
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 60,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            <div className="w-[420px] sm:w-[520px] lg:w-[620px] h-[420px] sm:h-[520px] lg:h-[620px] rounded-full border border-white/5" />
                        </motion.div>
                    </motion.div>

                    {/* Floating coin / chip 1 */}
                    <motion.div
                        style={{ x: tx3, y: ty3 }}
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.9 }}
                        className="absolute top-6 left-2 sm:left-6"
                    >
                        <motion.div
                            animate={{ y: [0, -14, 0] }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="glass rounded-3xl p-3 w-44 shadow-2xl"
                            data-testid="hero-card-portfolio"
                        >
                            <div className="text-[10px] uppercase tracking-widest text-white/50 font-mono">
                                Portfolio
                            </div>
                            <div className="mt-1 font-display text-2xl font-semibold">
                                $128,402
                            </div>
                            <div className="text-xs text-[#00D2D3] mt-0.5">
                                +4.82% today
                            </div>
                            <div className="mt-3 h-10 flex items-end gap-1">
                                {[8, 14, 10, 18, 22, 16, 26, 30, 24, 36].map(
                                    (h, i) => (
                                        <span
                                            key={i}
                                            style={{ height: `${h}px` }}
                                            className="w-1.5 rounded-full bg-gradient-to-t from-[#FF5B22] to-[#D926A9]"
                                        />
                                    ),
                                )}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Floating coin image */}
                    <motion.div
                        style={{ x: tx2, y: ty2 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.9, duration: 0.9 }}
                        className="absolute top-1/3 right-0 sm:right-2"
                    >
                        <motion.img
                            src={ASSETS.heroFloating[0]}
                            alt="3D coin"
                            animate={{ y: [0, 12, 0], rotate: [0, 4, 0] }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="w-28 sm:w-36 lg:w-44 rounded-3xl object-cover shadow-2xl"
                            data-testid="hero-floating-coin"
                        />
                    </motion.div>

                    {/* Live ticker pill */}
                    <motion.div
                        style={{ x: tx4, y: ty4 }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.0, duration: 0.9 }}
                        className="absolute bottom-10 left-4 sm:left-10"
                    >
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="glass rounded-full px-4 py-2.5 flex items-center gap-3 shadow-xl"
                            data-testid="hero-card-ticker"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#00D2D3] animate-pulse" />
                            <span className="font-mono text-xs text-white/80">
                                BTC
                            </span>
                            <span className="font-display text-sm font-semibold">
                                $103,418
                            </span>
                            <span className="font-mono text-xs text-[#00D2D3]">
                                +1.42%
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Abstract shape */}
                    <motion.div
                        style={{ x: tx3, y: ty3 }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.1, duration: 1.2 }}
                        className="absolute bottom-4 right-2 sm:right-8"
                    >
                        <motion.img
                            src={ASSETS.heroFloating[1]}
                            alt="3D abstract"
                            animate={{ rotate: [0, 8, 0], y: [0, -10, 0] }}
                            transition={{
                                duration: 9,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="w-24 sm:w-32 lg:w-40 rounded-3xl shadow-2xl object-cover"
                            data-testid="hero-floating-shape"
                        />
                    </motion.div>
                </div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
                style={{ opacity }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/40 text-[10px] font-mono uppercase tracking-[0.3em] flex flex-col items-center gap-2 pointer-events-none"
                data-testid="hero-scroll-cue"
            >
                <span>Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity }}
                    className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
                />
            </motion.div>
        </section>
    );
}
