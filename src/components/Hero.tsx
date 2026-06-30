import { useState } from "react";
import { ExternalLink, X, Award, MapPin, Sparkles, Building } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  const stats = [
    { label: "Business & Management", rank: "Top 40 Globally", detail: "QS World Rankings by Subject 2026" },
    { label: "Business & Management", rank: "Top 10 in Asia", detail: "QS Subject Rankings 2026" },
    { label: "Social Sciences", rank: "#2 in Singapore", detail: "Broad Subject Area" },
    { label: "Computer Science", rank: "Top 100 Globally", detail: "Highly specialized research labs" },
  ];

  return (
    <section id="admissions" className="relative h-[80vh] flex items-center overflow-hidden bg-institutional-navy">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center scale-105 animate-subtle-zoom"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhPoS5BC6NK7WLuOSum9Jo8Rq0f_ginNn5t2baedn_KYS358iQsFhubhqydSRioy-ZBBTSGAIhWGLMbGJucWaI-9YYJACKlPbu9LwyOBxKOXZfc0zuT1LhdhM4QmyBFru7Wl62X02TRuPcg9KoJ5t3DZQRc9y72KxRi7thJG9Q6ZAF6fP-DCI4YsFIIgQ6_n_9ZT4PStF8RP-qDS6ZulBwgHAWTsSPjCOI2Gg8TS6GpAIpHmlSHjMB3p5nNaGFQt4J5FJU8Cs9CxI')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-institutional-navy/95 via-institutional-navy/60 to-transparent"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
            WORLD-CLASS RECOGNITION
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white leading-tight mb-4 drop-shadow-md">
            SMU's Business &amp; Management Studies Ranked Among World's Top 40
          </h1>
          <p className="text-lg md:text-xl font-body text-white/90 font-light leading-relaxed mb-8 max-w-2xl">
            In the 2026 QS World University Rankings by Subject, SMU's Business &amp; Management programme also emerged as Asia's Top 10, rivalling institutions decades older.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-3 bg-prestige-gold text-white px-8 py-3.5 rounded font-bold text-sm tracking-wider hover:bg-opacity-95 transition-all group shadow-md"
          >
            READ MORE
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>

      {/* Rankings Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-2xl w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <Award className="w-8 h-8 text-prestige-gold" />
                <h3 className="text-2xl md:text-3xl font-bold font-display">
                  Global Ranking Milestones
                </h3>
              </div>

              <p className="text-sm font-body text-on-surface-variant mb-6 leading-relaxed">
                SMU's distinctive multi-disciplinary teaching and research methodologies continue to gain global acclaim. The QS World University Rankings by Subject 2026 highlights SMU's status as an elite center of learning in Asia.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-4 border border-surface-tan/60 bg-warm-white rounded hover:border-prestige-gold/50 transition-colors"
                  >
                    <div className="text-xs font-bold text-prestige-gold tracking-wider uppercase mb-1">
                      {stat.label}
                    </div>
                    <div className="text-xl font-bold font-display text-institutional-navy mb-1">
                      {stat.rank}
                    </div>
                    <div className="text-xs text-on-surface-variant font-body">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-surface-tan/60 text-xs text-on-surface-variant font-body">
                <span className="flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-prestige-gold" /> Established 2000
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-prestige-gold" /> Singapore City Centre
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-prestige-gold" /> Elite AACSB Accredited
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
