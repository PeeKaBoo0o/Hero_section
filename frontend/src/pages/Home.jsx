import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LivePrices from "../components/LivePrices";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";

export default function Home() {
    return (
        <main
            data-testid="home-page"
            className="relative min-h-screen text-white"
        >
            <ScrollProgress />
            <Navbar />
            <Hero />
            <LivePrices />
            <Features />
            <HowItWorks />
            <Stats />
            <Testimonials />
            <CTA />
            <Footer />
        </main>
    );
}
