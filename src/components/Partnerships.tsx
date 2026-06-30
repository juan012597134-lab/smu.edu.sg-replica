import { useState, FormEvent } from "react";
import { X, Handshake, Users, Landmark, Rocket, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type ProfileType = "corporate" | "university" | "startup";

export default function Partnerships() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeProfile, setActiveProfile] = useState<ProfileType>("corporate");
  const [isJoined, setIsJoined] = useState(false);

  // Form inputs
  const [orgName, setOrgName] = useState("");
  const [repName, setRepName] = useState("");
  const [repEmail, setRepEmail] = useState("");

  const profiles = {
    corporate: {
      title: "Corporate Partnership",
      icon: <Users className="w-6 h-6 text-prestige-gold" />,
      benefits: [
        "Co-create knowledge with SMU research labs",
        "Talent scouting & executive training opportunities",
        "Pioneering pilot programs for smart city solutions"
      ],
      cta: "Collaborate as Corporate"
    },
    university: {
      title: "University Alliance",
      icon: <Landmark className="w-6 h-6 text-prestige-gold" />,
      benefits: [
        "Dual-degree and credit-exchange courses",
        "Joint research grants & publications in Asia",
        "Faculty mobility and global seminar access"
      ],
      cta: "Connect as Academic Body"
    },
    startup: {
      title: "Venture Innovation",
      icon: <Rocket className="w-6 h-6 text-prestige-gold" />,
      benefits: [
        "SMU IIE incubator and accelerator access",
        "Mentorship from established venture leads",
        "Seed-funding opportunities and technology licensing"
      ],
      cta: "Pitch Venture Partnership"
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (orgName && repEmail) {
      setIsJoined(true);
      setTimeout(() => {
        setOrgName("");
        setRepName("");
        setRepEmail("");
      }, 2000);
    }
  };

  return (
    <section className="py-20 px-4 md:px-16 max-w-7xl mx-auto bg-warm-white">
      <div className="flex flex-col lg:flex-row bg-institutional-navy text-white overflow-hidden rounded-lg shadow-xl border border-white/5">
        {/* Left Column - Copy details */}
        <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block uppercase">
            Global and Industry Partnerships
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
            Bridging Asia and The World - Collaborate with SMU
          </h2>
          <p className="text-base md:text-lg font-body text-surface-dim mb-10 leading-relaxed">
            At SMU, we forge purposeful partnerships with leading industries, top universities, and forward-looking corporates to co-create knowledge, drive innovation, and solve real-world challenges. Anchored in Asia with a global outlook, our collaborations bridge diverse expertise and markets.
          </p>
          <button
            onClick={() => {
              setIsOpen(true);
              setIsJoined(false);
            }}
            className="inline-block border-2 border-prestige-gold text-prestige-gold px-8 py-3 font-bold text-sm tracking-wide hover:bg-prestige-gold hover:text-white transition-all w-fit cursor-pointer rounded"
          >
            Discover your Match »
          </button>
        </div>

        {/* Right Column - Image */}
        <div className="lg:w-1/2 h-[350px] lg:h-auto">
          <img
            alt="Business representatives in partnership collaboration"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida/AP1WRLuE117LWluHk-XreaWC1mQEAFqCfEY0SijubMNPi9wFbcAUM6xKBr-qq-yTU9sAcPy66uryuBFrT6gKnUdNEDDpYq7SibtUQYefbuCQvcSz-xmw00X0CPWP7Q6lJ70uVS8m1nsG8ZNiR6fFUhPaeu_ZMwgYUBZrDWqo_AoJB8yoXuJSFVs7Y5Nqpcn7JRzlrl-rWPeOt0psMIXM01T8GlqXlLPVCB4mNL0rkJ7pR_HU4oNdOe_eNaRlZTs"
          />
        </div>
      </div>

      {/* Matchmaking Selector Modal */}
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
              className="relative bg-white text-institutional-navy rounded-lg max-w-lg w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <Handshake className="w-8 h-8 text-prestige-gold" />
                <h3 className="text-2xl font-bold font-display">
                  Partnership Hub
                </h3>
              </div>

              {isJoined ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-display text-institutional-navy mb-2">
                    Collaboration Requested!
                  </h4>
                  <p className="text-sm text-on-surface-variant font-body px-4">
                    We've logged your request for a {profiles[activeProfile].title}. An alliance director from the SMU Office of Partnerships will connect with you soon.
                  </p>
                </motion.div>
              ) : (
                <div className="font-body text-sm space-y-6">
                  {/* Tabs */}
                  <div className="grid grid-cols-3 gap-2 border-b border-surface-tan pb-3">
                    {(Object.keys(profiles) as ProfileType[]).map((type) => (
                      <button
                        key={type}
                        onClick={() => setActiveProfile(type)}
                        className={`py-2 text-center text-xs font-bold transition-all rounded ${
                          activeProfile === type
                            ? "bg-prestige-gold text-white shadow-sm"
                            : "bg-surface-tan/30 hover:bg-surface-tan/70 text-institutional-navy"
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Active Profile Info */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      {profiles[activeProfile].icon}
                      <h4 className="text-lg font-bold font-display">
                        {profiles[activeProfile].title} Pathways
                      </h4>
                    </div>

                    <ul className="space-y-2.5 text-xs text-on-surface-variant">
                      {profiles[activeProfile].benefits.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-prestige-gold shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Quick Form */}
                  <form onSubmit={handleSubmit} className="space-y-3.5 border-t border-surface-tan/40 pt-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface mb-1 uppercase">
                          Organization *
                        </label>
                        <input
                          type="text"
                          required
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          placeholder="e.g. Acme Corp"
                          className="w-full px-3 py-1.5 text-xs border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface mb-1 uppercase">
                          Representative *
                        </label>
                        <input
                          type="text"
                          required
                          value={repName}
                          onChange={(e) => setRepName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full px-3 py-1.5 text-xs border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-on-surface mb-1 uppercase">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={repEmail}
                        onChange={(e) => setRepEmail(e.target.value)}
                        placeholder="e.g. j.doe@acme.com"
                        className="w-full px-3 py-1.5 text-xs border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-institutional-navy text-white font-bold py-2.5 rounded text-xs tracking-wider uppercase hover:bg-opacity-95 shadow"
                    >
                      {profiles[activeProfile].cta}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
