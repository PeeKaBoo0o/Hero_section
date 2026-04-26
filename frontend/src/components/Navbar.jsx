import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ASSETS, NAV_LINKS } from "../lib/content";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.header
            data-testid="navbar"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 w-[94%] max-w-6xl z-50 rounded-full transition-all duration-500 ${
                scrolled ? "glass-strong" : "glass"
            }`}
        >
            <div className="flex items-center justify-between px-4 md:px-6 py-2.5 md:py-3">
                <a
                    href="#top"
                    data-testid="navbar-logo"
                    className="flex items-center gap-2.5 group"
                >
                    <div className="relative w-9 h-9 md:w-10 md:h-10">
                        <img
                            src={ASSETS.logo}
                            alt="Vertex"
                            className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(255,91,34,0.35)] transition-transform duration-700 group-hover:rotate-[180deg]"
                        />
                    </div>
                    <span className="font-display text-lg md:text-xl font-semibold tracking-tight">
                        Vertex
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            data-testid={`navbar-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className="px-4 py-2 rounded-full text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <a
                        href="#cta"
                        data-testid="navbar-signin"
                        className="hidden sm:inline-flex px-4 py-2 rounded-full text-sm text-white/80 hover:text-white transition-colors"
                    >
                        Sign in
                    </a>
                    <a
                        href="#cta"
                        data-testid="navbar-connect-wallet"
                        className="btn-primary hidden sm:inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 rounded-full text-sm"
                    >
                        Connect wallet
                    </a>
                    <button
                        data-testid="navbar-mobile-toggle"
                        onClick={() => setOpen((v) => !v)}
                        className="md:hidden ml-1 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/5 transition"
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="md:hidden px-4 pb-4 pt-1 flex flex-col gap-1"
                >
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            data-testid={`navbar-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                            className="px-4 py-2.5 rounded-2xl text-sm text-white/80 hover:text-white hover:bg-white/5"
                        >
                            {l.label}
                        </a>
                    ))}
                    <a
                        href="#cta"
                        onClick={() => setOpen(false)}
                        data-testid="navbar-mobile-connect-wallet"
                        className="btn-primary mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-2xl text-sm"
                    >
                        Connect wallet
                    </a>
                </motion.div>
            )}
        </motion.header>
    );
}
