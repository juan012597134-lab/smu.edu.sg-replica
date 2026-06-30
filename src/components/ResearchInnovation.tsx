import { useState } from "react";
import { RESEARCH_PILLARS_DATA } from "../data";
import { ResearchPillar } from "../types";
import { ChevronRight, X, FlaskConical, User, Calendar, BookOpen, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ResearchInnovation() {
  const [selectedPillar, setSelectedPillar] = useState<ResearchPillar | null>(null);

  return (
    <section id="research" className="py-20 bg-institutional-navy text-white">
      <div className="px-4 md:px-16 max-w-7xl mx-auto text-center mb-16">
        <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
          RESEARCH &amp; INNOVATION
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
          Solving Real-World Challenges Through Research &amp; Innovation
        </h2>
        <p className="text-base md:text-lg font-body text-surface-dim max-w-3xl mx-auto leading-relaxed">
          Discover our key research pillars and the strategic initiatives led by SMU in each domain.
        </p>
      </div>

      <div className="px-4 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {RESEARCH_PILLARS_DATA.map((pillar) => (
          <div
            key={pillar.id}
            className="group relative overflow-hidden bg-primary-container h-[400px] rounded shadow-md border border-white/10"
          >
            <img
              alt={pillar.title}
              className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-700"
              src={pillar.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-institutional-navy via-institutional-navy/40 to-transparent"></div>
            <div className="absolute bottom-0 p-6 w-full flex flex-col items-start">
              <h3 className="text-2xl font-bold font-display mb-3 text-white">
                {pillar.title}
              </h3>
              <p className="text-xs font-body text-surface-dim mb-4 leading-relaxed line-clamp-2">
                {pillar.shortDesc}
              </p>
              <button
                onClick={() => setSelectedPillar(pillar)}
                className="inline-flex items-center text-sm text-prestige-gold font-bold hover:underline group/btn bg-transparent border-0 p-0 cursor-pointer text-left"
              >
                Learn More
                <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button
          onClick={() => setSelectedPillar(RESEARCH_PILLARS_DATA[0])}
          className="inline-block border border-prestige-gold text-prestige-gold px-8 py-3.5 font-bold text-sm tracking-wide hover:bg-prestige-gold hover:text-white transition-all cursor-pointer rounded"
        >
          Dive deeper into our research »
        </button>
      </div>

      {/* Research Detail Modal */}
      <AnimatePresence>
        {selectedPillar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPillar(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-2xl w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedPillar(null)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden">
                <img
                  src={selectedPillar.image}
                  alt={selectedPillar.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30"></div>
                <div className="absolute bottom-4 left-8 text-white font-display font-bold text-2xl md:text-3xl drop-shadow-md">
                  {selectedPillar.title}
                </div>
              </div>

              <div className="space-y-6 font-body">
                <div>
                  <h4 className="text-xs font-bold text-prestige-gold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FlaskConical className="w-4 h-4" /> Pillar Research Overview
                  </h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {selectedPillar.fullDesc}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-prestige-gold uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Active High-Impact Projects
                  </h4>

                  <div className="space-y-3">
                    {selectedPillar.projects.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-4 border border-surface-tan/50 bg-warm-white rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                      >
                        <div>
                          <div className="text-sm font-bold text-institutional-navy font-display">
                            {proj.title}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-on-surface-variant mt-1">
                            <User className="w-3.5 h-3.5 text-prestige-gold" /> Lead Researcher: {proj.leader}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-prestige-gold bg-surface-tan/40 px-2 py-0.5 rounded shrink-0">
                          <Calendar className="w-3.5 h-3.5" /> Est. {proj.year}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-surface-tan/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="text-xs text-on-surface-variant">
                    Collaborating with global labs, industry leaders, and municipal bodies.
                  </div>
                  <a
                    href="#footer"
                    onClick={() => setSelectedPillar(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-prestige-gold hover:underline"
                  >
                    Contact Research Office <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
