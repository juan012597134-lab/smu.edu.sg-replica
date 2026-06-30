import { useState, FormEvent } from "react";
import { EVENTS_DATA } from "../data";
import { SMUEvent } from "../types";
import { ChevronRight, X, Calendar, MapPin, Clock, Sparkles, AlertCircle, Ticket } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function EventsAhead() {
  const [activeEvent, setActiveEvent] = useState<SMUEvent | null>(null);
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeEvent && name && email) {
      setIsRegistering(true);
      setTimeout(() => {
        setRegisteredIds([...registeredIds, activeEvent.id]);
        setIsRegistering(false);
        setActiveEvent(null);
        setName("");
        setEmail("");
      }, 1500);
    }
  };

  return (
    <section id="events" className="py-20 bg-surface-tan/10 border-y border-surface-tan/40">
      <div className="px-4 md:px-16 max-w-7xl mx-auto text-center mb-16">
        <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
          EVENTS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-display text-institutional-navy">
          Explore What's Ahead
        </h2>
      </div>

      <div className="px-4 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {EVENTS_DATA.map((event) => {
          const isRegistered = registeredIds.includes(event.id);
          return (
            <div
              key={event.id}
              className="bg-white p-0 overflow-hidden shadow-sm hover:shadow-md border border-surface-tan/50 transition-all rounded flex flex-col justify-between"
            >
              <div>
                <div className="h-48 overflow-hidden relative bg-surface-tan">
                  <img
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                    src={event.image}
                  />
                  {isRegistered && (
                    <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded shadow-md flex items-center gap-1">
                      <Ticket className="w-3.5 h-3.5" /> RSVP'd
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-bold font-display text-institutional-navy mb-4">
                    {event.title}
                  </h4>
                  <p className="text-sm font-body text-on-surface-variant mb-6 line-clamp-3 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 mt-auto border-t border-surface-tan/30">
                <button
                  onClick={() => setActiveEvent(event)}
                  className="text-prestige-gold font-bold flex items-center gap-2 hover:underline bg-transparent border-0 p-0 text-sm cursor-pointer"
                >
                  {isRegistered ? "View RSVP Details" : event.id === "event-3" ? "Join Celebration" : "Learn more"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <button
          onClick={() => setIsCalendarOpen(true)}
          className="bg-institutional-navy text-white px-10 py-3.5 rounded font-bold text-sm tracking-wide hover:bg-opacity-95 active:scale-95 transition-all shadow-md cursor-pointer"
        >
          Explore Events Calendar »
        </button>
      </div>

      {/* Events Register Modal */}
      <AnimatePresence>
        {activeEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveEvent(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-md w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setActiveEvent(null)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-6">
                <Ticket className="w-8 h-8 text-prestige-gold animate-bounce" />
                <h3 className="text-2xl font-bold font-display">
                  Event Registration
                </h3>
              </div>

              <div className="bg-surface-tan/30 p-4 rounded-md space-y-2 mb-6 text-xs font-body text-on-surface-variant">
                <h4 className="text-sm font-bold text-institutional-navy font-display">
                  {activeEvent.title}
                </h4>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-prestige-gold" />
                  <span>{activeEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-prestige-gold" />
                  <span>{activeEvent.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-prestige-gold" />
                  <span>{activeEvent.location}</span>
                </div>
              </div>

              {registeredIds.includes(activeEvent.id) ? (
                <div className="text-center py-6 space-y-4 font-body">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Ticket className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-base">You are registered!</h5>
                    <p className="text-xs text-on-surface-variant mt-1 px-4 leading-relaxed">
                      We sent your confirmation pass and campus map coordinates to your email. See you at the event!
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveEvent(null)}
                    className="w-full bg-prestige-gold text-white font-bold py-2.5 rounded text-xs"
                  >
                    Got It, Thanks!
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4 font-body text-sm">
                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Bryan Lim"
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface mb-1 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. bryan.lim@smu.edu"
                      className="w-full px-3 py-2 border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
                    />
                  </div>

                  <p className="text-[11px] text-on-surface-variant flex items-start gap-1 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-prestige-gold shrink-0 mt-0.5" />
                    <span>RSVP is free but seats are capped. Early attendance is recommended 15 minutes before program starts.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={isRegistering}
                    className="w-full bg-prestige-gold text-white font-bold py-3 rounded hover:bg-opacity-95 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    {isRegistering ? "Securing Seat..." : "RSVP For Free Now"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Calendar Overlay */}
      <AnimatePresence>
        {isCalendarOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCalendarOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-xl w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden"
            >
              <button
                onClick={() => setIsCalendarOpen(false)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-6 border-b border-surface-tan pb-3">
                <Calendar className="w-7 h-7 text-prestige-gold animate-pulse" />
                <h3 className="text-2xl font-bold font-display">
                  SMU University Calendar 2026
                </h3>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 font-body text-xs">
                {[
                  { month: "JULY", day: "01", title: "Global Summer Programme Commences", time: "09:00 AM", tag: "Academic" },
                  { month: "JULY", day: "12", title: "SMU Open House Information Sessions", time: "10:00 AM", tag: "Admissions" },
                  { month: "JULY", day: "24", title: "ASEAN Economic Summit (SMU Auditorium)", time: "01:30 PM", tag: "Research" },
                  { month: "JULY", day: "31", title: "Class of 2026 Commencement Ceremonies", time: "08:30 AM", tag: "Milestone" },
                  { month: "AUG", day: "15", title: "SMU Alumni Homecoming Festival", time: "05:00 PM", tag: "Social" },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-3 border-b border-surface-tan/40 items-center hover:bg-warm-white transition-colors">
                    <div className="w-12 h-12 bg-prestige-gold text-white flex flex-col justify-center items-center rounded shrink-0">
                      <span className="font-bold font-display text-[11px] uppercase leading-none">{item.month}</span>
                      <span className="font-bold font-display text-base leading-none mt-1">{item.day}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-sm text-institutional-navy">{item.title}</div>
                      <div className="text-on-surface-variant flex items-center gap-1.5 mt-1">
                        <Clock className="w-3 h-3 text-prestige-gold" /> {item.time}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase text-prestige-gold bg-surface-tan/40 px-2 py-0.5 rounded shrink-0">
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-surface-tan/40 text-center">
                <button
                  onClick={() => setIsCalendarOpen(false)}
                  className="bg-institutional-navy text-white text-xs font-bold py-2.5 px-6 rounded hover:bg-opacity-95 transition-all shadow"
                >
                  Close Calendar View
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
