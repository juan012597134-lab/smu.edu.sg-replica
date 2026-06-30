import { useState, FormEvent } from "react";
import { PROGRAMMES_DATA } from "../data";
import { BookOpen, GraduationCap, Award, Calendar, Landmark, Sparkles, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FutureProgrammes() {
  const [activeLevel, setActiveLevel] = useState<"undergraduate" | "postgraduate" | "professional">("undergraduate");
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [programChoice, setProgramChoice] = useState("");

  const filteredProgrammes = PROGRAMMES_DATA.filter((p) => p.level === activeLevel);

  const handleOpenInquiry = (type: string) => {
    setInquiryType(type);
    setIsInquiryOpen(true);
    setIsSubmitted(false);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setName("");
        setEmail("");
        setPhone("");
        setProgramChoice("");
      }, 2000);
    }
  };

  return (
    <section id="programmes" className="py-20 px-4 md:px-16 max-w-7xl mx-auto bg-warm-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column - Image with overlapping quote */}
        <div className="relative">
          <div className="aspect-[1.5] rounded-lg overflow-hidden shadow-md">
            <img
              alt="SMU students collaborating in classroom"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/AP1WRLubzOClo36OAiZKDplmGA_AQEDXTQPn6X8TK8wbvRyeIsvFa194vxgbWxH32urcOxcHhwXYp1JLE7DUhynGMvNUmfYZZMYmPr1gtB_n-M-8O8T4JYlCaoSZ_VrCG4EWhDdqk9WIJ0sBUIsBSPVIjicXaS5hNzdTH74-1FARoEJ7zQkSOXUOkXcJw6o8_F9LjPQT4kgkWDh27UVVFVzoDSh0L4dBx_85cXbJJPETsl2kyjuJS6_jez3rsw"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-prestige-gold p-8 text-white hidden md:block max-w-[320px] shadow-lg border border-white/10">
            <p className="text-xl font-display font-medium italic leading-relaxed">
              "Turning knowledge into action for global impact."
            </p>
          </div>
        </div>

        {/* Right Column - Title & Interactive Filter trigger */}
        <div>
          <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
            STUDYING IN SMU
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-institutional-navy mb-6">
            Shape Your Future with SMU's Industry-relevant Programmes
          </h2>
          <p className="text-base md:text-lg font-body text-on-surface-variant mb-8 leading-relaxed">
            Our innovative curriculum equips students with critical thinking, leadership skills, and a global perspective, preparing them to excel in diverse, rapidly evolving industries.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <button
              onClick={() => handleOpenInquiry("General Program Inquiry")}
              className="border-2 border-institutional-navy text-institutional-navy px-6 py-3 font-bold text-sm tracking-wide hover:bg-institutional-navy hover:text-white transition-all flex items-center gap-2 cursor-pointer"
            >
              Find a Programme »
            </button>
            <button
              onClick={() => handleOpenInquiry("Admissions Inquiry")}
              className="border-2 border-surface-tan text-institutional-navy px-6 py-3 font-bold text-sm tracking-wide hover:bg-surface-tan transition-all flex items-center gap-2 cursor-pointer"
            >
              Admissions Information »
            </button>
          </div>

          <div className="pt-8 border-t border-surface-tan">
            <p className="text-xs font-bold tracking-wider text-on-surface-variant uppercase mb-6">
              EXPLORE PROGRAMMES BY ACADEMIC LEVELS
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setActiveLevel("undergraduate")}
                className={`p-4 text-center text-sm font-bold tracking-wide transition-all ${
                  activeLevel === "undergraduate"
                    ? "bg-prestige-gold text-white shadow-md scale-102"
                    : "bg-surface-tan/50 text-institutional-navy hover:bg-surface-tan"
                }`}
              >
                Undergraduates »
              </button>
              <button
                onClick={() => setActiveLevel("postgraduate")}
                className={`p-4 text-center text-sm font-bold tracking-wide transition-all ${
                  activeLevel === "postgraduate"
                    ? "bg-prestige-gold text-white shadow-md scale-102"
                    : "bg-surface-tan/50 text-institutional-navy hover:bg-surface-tan"
                }`}
              >
                Postgraduates »
              </button>
              <button
                onClick={() => setActiveLevel("professional")}
                className={`p-4 text-center text-sm font-bold tracking-wide transition-all ${
                  activeLevel === "professional"
                    ? "bg-prestige-gold text-white shadow-md scale-102"
                    : "bg-surface-tan/50 text-institutional-navy hover:bg-surface-tan"
                }`}
              >
                Professional Education »
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Programmes Display Grid */}
      <div className="mt-16 border-t border-surface-tan/40 pt-12">
        <h3 className="text-xl font-bold font-display text-institutional-navy mb-8 flex items-center gap-2">
          {activeLevel === "undergraduate" && <GraduationCap className="w-6 h-6 text-prestige-gold" />}
          {activeLevel === "postgraduate" && <BookOpen className="w-6 h-6 text-prestige-gold" />}
          {activeLevel === "professional" && <Award className="w-6 h-6 text-prestige-gold" />}
          Featured {activeLevel.charAt(0).toUpperCase() + activeLevel.slice(1)} Programmes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProgrammes.map((prog) => (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-surface-tan p-6 flex flex-col justify-between hover:shadow-lg hover:border-prestige-gold/50 transition-all rounded"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium mb-3">
                    <Landmark className="w-3.5 h-3.5 text-prestige-gold" />
                    <span>{prog.school}</span>
                  </div>
                  <h4 className="text-lg font-bold font-display text-institutional-navy mb-3">
                    {prog.name}
                  </h4>
                  <p className="text-sm font-body text-on-surface-variant mb-4 leading-relaxed line-clamp-3">
                    {prog.description}
                  </p>
                </div>

                <div className="border-t border-surface-tan/50 pt-4 mt-4">
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-3 font-semibold font-body">
                    <Calendar className="w-3.5 h-3.5 text-prestige-gold" />
                    <span>Duration: {prog.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {prog.careerPaths.map((path, idx) => (
                      <span
                        key={idx}
                        className="bg-surface-tan/30 text-institutional-navy/90 text-[11px] px-2 py-0.5 rounded font-body"
                      >
                        {path}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Inquiry Form Modal */}
      <AnimatePresence>
        {isInquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInquiryOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-md w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setIsInquiryOpen(false)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-7 h-7 text-prestige-gold animate-pulse" />
                <h3 className="text-2xl font-bold font-display">
                  {inquiryType}
                </h3>
              </div>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold font-display text-institutional-navy mb-2">
                    Inquiry Submitted!
                  </h4>
                  <p className="text-sm text-on-surface-variant font-body">
                    Thank you, {name || "future student"}. Our admissions counselor will contact you within 2 working days.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4 font-body text-sm">
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rachel Tan"
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold focus:ring-1 focus:ring-prestige-gold bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. rachel@example.com"
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold focus:ring-1 focus:ring-prestige-gold bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +65 9123 4567"
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold focus:ring-1 focus:ring-prestige-gold bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
                      Preferred Program Area
                    </label>
                    <select
                      value={programChoice}
                      onChange={(e) => setProgramChoice(e.target.value)}
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold focus:ring-1 focus:ring-prestige-gold bg-white text-sm"
                    >
                      <option value="">Select an academic field...</option>
                      <option value="Business Management">Business Management & Administration</option>
                      <option value="Computer Science">Computer Science & FinTech</option>
                      <option value="Law">Law & Legal Studies</option>
                      <option value="Sustainability">Sustainability & ESG Leadership</option>
                    </select>
                  </div>

                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    By submitting this form, you authorize SMU to contact you regarding enrollment resources and campus events.
                  </p>

                  <button
                    type="submit"
                    className="w-full bg-prestige-gold text-white font-bold py-3 rounded hover:bg-opacity-95 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Send Request <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
