import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { TrendingUp, TrendingDown } from "lucide-react";
import { COIN_IDS } from "../lib/content";

/** Live Prices ticker — CoinGecko (no key required). */
export default function LivePrices() {
    const [data, setData] = useState([]);
    const [error, setError] = useState(false);

    useEffect(() => {
        let mounted = true;
        const fetchPrices = async () => {
            try {
                const ids = COIN_IDS.map((c) => c.id).join(",");
                const res = await fetch(
                    `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
                );
                if (!res.ok) throw new Error("bad");
                const json = await res.json();
                if (!mounted) return;
                const merged = COIN_IDS.map((c) => ({
                    ...c,
                    price: json[c.id]?.usd ?? 0,
                    change: json[c.id]?.usd_24h_change ?? 0,
                }));
                setData(merged);
                setError(false);
            } catch {
                if (!mounted) return;
                // Fallback static data so UI stays alive
                setError(true);
                setData(
                    COIN_IDS.map((c, i) => ({
                        ...c,
                        price: [
                            103418, 3812, 224, 1.06, 2.41, 612, 8.42, 18.7,
                            42.1, 0.412,
                        ][i],
                        change: [
                            1.42, -0.62, 3.18, 0.41, -1.22, 0.84, 2.6, -0.32,
                            1.18, 4.21,
                        ][i],
                    })),
                );
            }
        };
        fetchPrices();
        const id = setInterval(fetchPrices, 30000);
        return () => {
            mounted = false;
            clearInterval(id);
        };
    }, []);

    const fmt = (n) => {
        if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
        if (n >= 1) return n.toFixed(2);
        return n.toFixed(4);
    };

    return (
        <section
            id="prices"
            data-testid="live-prices-section"
            className="relative py-12 md:py-16 z-10"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 mb-6 flex items-end justify-between gap-4">
                <div>
                    <p className="font-mono uppercase tracking-[0.3em] text-xs text-white/50">
                        Live markets
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl mt-2">
                        The tape, in{" "}
                        <span className="text-accent-gradient">real time</span>
                        {error && (
                            <span className="ml-2 align-middle text-xs font-mono text-white/40">
                                · cached
                            </span>
                        )}
                    </h3>
                </div>
                <div className="hidden md:flex items-center gap-2 text-xs font-mono text-white/50">
                    <span className="w-2 h-2 rounded-full bg-[#00D2D3] animate-pulse" />
                    streaming · CoinGecko
                </div>
            </div>

            <div className="marquee-mask" data-testid="live-prices-marquee">
                <Marquee
                    gradient={false}
                    speed={45}
                    pauseOnHover
                    className="py-2"
                >
                    {data.map((c, i) => (
                        <div
                            key={`${c.id}-${i}`}
                            data-testid={`price-tile-${c.symbol}`}
                            className="mx-3 inline-flex items-center gap-3 px-5 py-3 rounded-2xl glass min-w-[220px]"
                        >
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center font-mono font-semibold text-xs"
                                style={{
                                    background: `${c.color}22`,
                                    color: c.color,
                                    boxShadow: `0 0 18px ${c.color}33`,
                                }}
                            >
                                {c.symbol}
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display text-lg font-semibold leading-tight">
                                    ${fmt(c.price)}
                                </span>
                                <span
                                    className={`font-mono text-xs flex items-center gap-1 ${
                                        c.change >= 0
                                            ? "text-[#00D2D3]"
                                            : "text-[#FF5B22]"
                                    }`}
                                >
                                    {c.change >= 0 ? (
                                        <TrendingUp size={12} />
                                    ) : (
                                        <TrendingDown size={12} />
                                    )}
                                    {c.change >= 0 ? "+" : ""}
                                    {c.change.toFixed(2)}%
                                </span>
                            </div>
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    );
}
