import Header from "./components/Header";
import Hero from "./components/Hero";
import FutureProgrammes from "./components/FutureProgrammes";
import ResearchInnovation from "./components/ResearchInnovation";
import NewsUpdates from "./components/NewsUpdates";
import Partnerships from "./components/Partnerships";
import EventsAhead from "./components/EventsAhead";
import Socials from "./components/Socials";
import NextSteps from "./components/NextSteps";
import Footer from "./components/Footer";
import QuickInquiry from "./components/QuickInquiry";

export default function App() {
  return (
    <div className="min-h-screen bg-warm-white text-institutional-navy selection:bg-prestige-gold/30 selection:text-institutional-navy font-body antialiased">
      {/* Top Navigation */}
      <Header />

      {/* Main Sections */}
      <main className="pt-20">
        {/* World-Class Recognition Hero */}
        <Hero />

        {/* Study in SMU - Degree Explorer */}
        <FutureProgrammes />

        {/* Research and Innovation Bento */}
        <ResearchInnovation />

        {/* Latest News & Blog Feed */}
        <NewsUpdates />

        {/* Global and Industry Partnerships */}
        <Partnerships />

        {/* Explore What's Ahead - Events Hub */}
        <EventsAhead />

        {/* Instagram/Social Media Feed Grid */}
        <Socials />

        {/* Action Campaign Cards */}
        <NextSteps />
      </main>

      {/* Institutional Footer */}
      <Footer />

      {/* Floating Action Student AI Support Chat */}
      <QuickInquiry />
    </div>
  );
}
