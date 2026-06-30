import { useState, FormEvent } from "react";
import { ArrowRight, X, Heart, Landmark, HelpCircle, Briefcase, FileText, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NextSteps() {
  const [activeModal, setActiveModal] = useState<"apply" | "give" | "join" | null>(null);
  const [giveAmount, setGiveAmount] = useState("100");
  const [customAmount, setCustomAmount] = useState("");
  const [isDone, setIsDone] = useState(false);

  // Form states for Apply/Join
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeName, setResumeName] = useState("");

  const handleGiveSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsDone(true);
    setTimeout(() => {
      setActiveModal(null);
      setIsDone(false);
      setGiveAmount("100");
      setCustomAmount("");
    }, 2000);
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsDone(true);
    setTimeout(() => {
      setActiveModal(null);
      setIsDone(false);
      setName("");
      setEmail("");
    }, 2000);
  };

  return (
    <section className="py-20 px-4 md:px-16 max-w-7xl mx-auto bg-warm-white border-t border-surface-tan/40">
      <div className="text-center mb-16">
        <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block uppercase">
          Continue Your Journey
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-display text-institutional-navy">
          Take the next step with SMU
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Apply Now */}
        <div
          onClick={() => setActiveModal("apply")}
          className="group block bg-white border border-surface-tan overflow-hidden hover:border-prestige-gold transition-colors cursor-pointer rounded shadow-sm"
        >
          <div className="h-56 overflow-hidden">
            <img
              alt="Prospective SMU student studying"
              className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida/AP1WRLv20Qjt6TNOm2cyx-CdR8OPFfF8QTU-q_kdba43uz4QZsCu6Qnbl1VG1007ihlxntoQNteztx3B1G8vgiY2JGx6FiGRxK7K1TnPz9CRbcuzzqMPoh4KHFIrftZnC4SpOAu2KqZ28jjY6tddSXJUrGDv4vAtvQuyk-Q4eKw5u3r9X_QhSMsb2blgR2W_2rYzFeQaCICwukiEuNu20YeAz7sgboP_P2zAat6kjnPc_xaGwNypx7-aiJBXaWg"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold font-display text-institutional-navy">
                Apply Now
              </h3>
              <ArrowRight className="w-5 h-5 text-prestige-gold transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-sm font-body text-on-surface-variant leading-relaxed">
              Ready to lead, grow, and make change? Take the first step toward an inspiring SMU journey.
            </p>
          </div>
        </div>

        {/* Give Now */}
        <div
          onClick={() => setActiveModal("give")}
          className="group block bg-white border border-surface-tan overflow-hidden hover:border-prestige-gold transition-colors cursor-pointer rounded shadow-sm"
        >
          <div className="h-56 overflow-hidden">
            <img
              alt="SMU donation project hands"
              className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida/AP1WRLs6OWxoLJ8rYrkcVPS7eyHt2fV3JVnEAuHsAuJkTAiT5vC3zxcyZfyq_o3S11PvFUlnw_fVmyZGtPvdDqcsl2DhO2T7DpX80Hsr306zstRN1rB0_fjba6_jbF_SPvmHm3_7fcEeBOq8jEoZaTkrME_wAyCt6yCQnYWIyhUUaXRnpMTRwkCJlBoKsr3c4NBT1TCbPQ7o1z8jyBp5blcWJXAzwnNZKO0Alz-VB6Ez2sQ0_DxCIauM51gb7CU"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold font-display text-institutional-navy">
                Give Now
              </h3>
              <ArrowRight className="w-5 h-5 text-prestige-gold transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-sm font-body text-on-surface-variant leading-relaxed">
              Empower future changemakers. Your gift drives opportunities, innovation, and meaningful impact.
            </p>
          </div>
        </div>

        {/* Join SMU */}
        <div
          onClick={() => setActiveModal("join")}
          className="group block bg-white border border-surface-tan overflow-hidden hover:border-prestige-gold transition-colors cursor-pointer rounded shadow-sm"
        >
          <div className="h-56 overflow-hidden">
            <img
              alt="SMU staff and faculty cohort"
              className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida/AP1WRLtfxLEz7p60WazNeBDnFdA4Qei5MlzleDR1rL7YWMV8wj7xR6eMzJJo013m1dUtQ38SFEZQydl6sUb1cnTnrjrcM1Tr6Pf9ngpwblEDzINqhY_5eKv1gSzg1V9o4aWNLM8ajtVmfPtAWlmdMMDkcaQLyDdFnrW9F1MrV_pYusLbGVJ6OLJCALkeNjkQy-PrzG69kuhMdjBfqV5TU7he7akK4GDpSlaJz6WBGZ7YpFq45-ddZPQLch1ltMY"
            />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold font-display text-institutional-navy">
                Join SMU
              </h3>
              <ArrowRight className="w-5 h-5 text-prestige-gold transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-sm font-body text-on-surface-variant leading-relaxed">
              Be part of a vibrant, purpose-driven community. Explore various teaching or administrative openings.
            </p>
          </div>
        </div>
      </div>

      {/* Dynamic Interaction Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-md w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* APPLY MODAL */}
              {activeModal === "apply" && (
                <div>
                  <div className="flex items-center gap-2.5 mb-6 border-b border-surface-tan pb-3">
                    <FileText className="w-7 h-7 text-prestige-gold" />
                    <h3 className="text-2xl font-bold font-display">Admissions Application</h3>
                  </div>

                  {isDone ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 font-body">
                      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="text-lg font-bold font-display mb-1">Application Started!</h4>
                      <p className="text-xs text-on-surface-variant px-4">
                        We sent a personalized applicant ID and checklist link to {email}. Welcome to the journey!
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4 font-body text-sm">
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Start your official digital admission portal. You can draft, edit, and upload credentials iteratively.
                      </p>
                      <div>
                        <label className="block text-[10px] font-bold uppercase mb-1">Full Legal Name *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rachel Lim"
                          className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase mb-1">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. rachel@example.com"
                          className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-prestige-gold text-white font-bold py-3 rounded hover:bg-opacity-95 shadow"
                      >
                        Launch Application Portal
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* GIVE MODAL */}
              {activeModal === "give" && (
                <div>
                  <div className="flex items-center gap-2.5 mb-6 border-b border-surface-tan pb-3">
                    <Heart className="w-7 h-7 text-prestige-gold animate-pulse" />
                    <h3 className="text-2xl font-bold font-display">SMU Giving Campaign</h3>
                  </div>

                  {isDone ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 font-body">
                      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Heart className="w-8 h-8 fill-current text-red-500 animate-ping" />
                      </div>
                      <h4 className="text-lg font-bold font-display mb-1">Thank You for Your Gift!</h4>
                      <p className="text-xs text-on-surface-variant px-4">
                        Your mock contribution of ${customAmount || giveAmount} helps secure scholarships for deserving candidates in Asia.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleGiveSubmit} className="space-y-4 font-body text-sm">
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Join alumni and global friends in empowering low-income students with access to education.
                      </p>
                      
                      <div className="grid grid-cols-4 gap-2">
                        {["50", "100", "250", "500"].map((amt) => (
                          <button
                            type="button"
                            key={amt}
                            onClick={() => {
                              setGiveAmount(amt);
                              setCustomAmount("");
                            }}
                            className={`py-2 text-xs font-bold transition-all rounded ${
                              giveAmount === amt && !customAmount
                                ? "bg-prestige-gold text-white shadow"
                                : "bg-surface-tan/30 hover:bg-surface-tan/70"
                            }`}
                          >
                            ${amt}
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase mb-1">Custom Amount ($ SGD)</label>
                        <input
                          type="number"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setGiveAmount("");
                          }}
                          placeholder="Enter other amount..."
                          className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-institutional-navy text-white font-bold py-3 rounded hover:bg-opacity-95 shadow flex items-center justify-center gap-2"
                      >
                        <Heart className="w-4 h-4" /> Donate ${customAmount || giveAmount} Now
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* JOIN MODAL */}
              {activeModal === "join" && (
                <div>
                  <div className="flex items-center gap-2.5 mb-6 border-b border-surface-tan pb-3">
                    <Briefcase className="w-7 h-7 text-prestige-gold" />
                    <h3 className="text-2xl font-bold font-display">Careers at SMU</h3>
                  </div>

                  {isDone ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 font-body">
                      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="text-lg font-bold font-display mb-1">Application Received!</h4>
                      <p className="text-xs text-on-surface-variant px-4">
                        Thank you. Your resume profile has been registered in our HR database. We will trigger matching warnings when open files match.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4 font-body text-sm">
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        Upload your profile to register interest in open positions: faculty lectures, research advisors, or support roles.
                      </p>
                      <div>
                        <label className="block text-[10px] font-bold uppercase mb-1">Work Email Address *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. academic@example.com"
                          className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase mb-1">Attach Resume Profile (.pdf, .docx) *</label>
                        <div className="border-2 border-dashed border-surface-tan rounded-md p-4 text-center cursor-pointer hover:border-prestige-gold/50 bg-warm-white transition-colors">
                          <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) setResumeName(file.name);
                            }}
                          />
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <Briefcase className="w-8 h-8 text-prestige-gold/70 mx-auto mb-2" />
                            <span className="text-xs font-semibold block text-institutional-navy">
                              {resumeName ? `Attached: ${resumeName}` : "Click to select or drag Resume"}
                            </span>
                          </label>
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-institutional-navy text-white font-bold py-3 rounded hover:bg-opacity-95 shadow"
                      >
                        Submit General Application
                      </button>
                    </form>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
