import { ASSETS } from "../lib/content";
import { Twitter, Github, Linkedin } from "lucide-react";

const COLUMNS = [
    {
        title: "Product",
        links: ["Wallet", "Exchange", "Yield", "API", "Mobile"],
    },
    {
        title: "Company",
        links: ["About", "Careers", "Press", "Brand"],
    },
    {
        title: "Resources",
        links: ["Docs", "Status", "Security", "Bug bounty"],
    },
    {
        title: "Legal",
        links: ["Terms", "Privacy", "Disclosures"],
    },
];

export default function Footer() {
    return (
        <footer
            data-testid="footer"
            className="relative py-16 md:py-20 z-10 border-t border-white/5"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
                    <div className="col-span-2 md:col-span-4">
                        <div className="flex items-center gap-2.5">
                            <img
                                src={ASSETS.logo}
                                alt="Vertex"
                                className="w-9 h-9 object-contain"
                            />
                            <span className="font-display text-xl font-semibold">
                                Vertex
                            </span>
                        </div>
                        <p className="mt-4 text-sm text-white/50 max-w-xs leading-relaxed">
                            Crypto, in motion. A wallet, an exchange, a yield
                            engine — choreographed into one cinematic surface.
                        </p>
                        <div className="mt-6 flex items-center gap-2">
                            {[Twitter, Github, Linkedin].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    data-testid={`footer-social-${i}`}
                                    aria-label="Social"
                                    className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition"
                                >
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {COLUMNS.map((c) => (
                        <div key={c.title} className="md:col-span-2">
                            <div className="font-mono text-xs uppercase tracking-[0.25em] text-white/45">
                                {c.title}
                            </div>
                            <ul className="mt-4 flex flex-col gap-2.5">
                                {c.links.map((l) => (
                                    <li key={l}>
                                        <a
                                            href="#"
                                            className="text-sm text-white/70 hover:text-white transition-colors"
                                        >
                                            {l}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-14 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                    <span className="text-xs text-white/40 font-mono">
                        © {new Date().getFullYear()} Vertex Labs · Crypto
                        involves risk. Don't invest more than you can lose.
                    </span>
                    <span className="text-xs text-white/40 font-mono">
                        Made with motion.
                    </span>
                </div>
            </div>
        </footer>
    );
}
