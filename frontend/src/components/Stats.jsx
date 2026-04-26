import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
    {
        label: "Total value secured",
        value: 18.4,
        prefix: "$",
        suffix: "B",
        decimals: 1,
    },
    {
        label: "Active wallets",
        value: 4.2,
        prefix: "",
        suffix: "M",
        decimals: 1,
    },
    {
        label: "Chains supported",
        value: 32,
        prefix: "",
        suffix: "+",
        decimals: 0,
    },
    {
        label: "Median latency",
        value: 84,
        prefix: "",
        suffix: "ms",
        decimals: 0,
    },
];

function Counter({ to, decimals = 0, prefix = "", suffix = "" }) {
    const [val, setVal] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!inView) return;
        const duration = 1600;
        const start = performance.now();
        let raf;
        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(eased * to);
            if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [inView, to]);

    return (
        <span ref={ref} className="font-display tabular-nums">
            {prefix}
            {val.toFixed(decimals)}
            {suffix}
        </span>
    );
}

export default function Stats() {
    return (
        <section
            id="stats"
            data-testid="stats-section"
            className="relative py-24 md:py-32 z-10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
                    <div className="md:col-span-5">
                        <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                            By the numbers
                        </p>
                        <h2
                            data-testid="stats-heading"
                            className="font-display text-4xl sm:text-5xl lg:text-6xl mt-3 font-bold leading-[1]"
                        >
                            Built like{" "}
                            <span className="text-accent-gradient">
                                infrastructure
                            </span>
                            .
                        </h2>
                        <p className="mt-5 text-white/55 max-w-md">
                            Numbers that don't blink. Telemetry public. Audits
                            ongoing. Withdrawals always open.
                        </p>
                    </div>

                    <div className="md:col-span-7 grid grid-cols-2 gap-4 md:gap-6">
                        {STATS.map((s, i) => (
                            <motion.div
                                key={s.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.08,
                                    ease: [0.2, 0.8, 0.2, 1],
                                }}
                                data-testid={`stat-${i}`}
                                className="rounded-3xl glass p-6 md:p-8"
                            >
                                <div className="text-5xl md:text-6xl font-bold leading-none">
                                    <span className="text-accent-gradient">
                                        <Counter
                                            to={s.value}
                                            prefix={s.prefix}
                                            suffix={s.suffix}
                                            decimals={s.decimals}
                                        />
                                    </span>
                                </div>
                                <div className="mt-3 text-sm text-white/55 font-mono uppercase tracking-widest">
                                    {s.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
