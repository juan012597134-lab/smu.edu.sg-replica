import { useState, useEffect } from "react";
import { Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 h-20 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-surface-tan"
          : "bg-surface-bright border-surface-tan shadow-sm"
      }`}
    >
      <nav className="flex justify-between items-center w-full px-4 md:px-16 h-20 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div className="flex items-center gap-8">
          <a
            href="/"
            className="text-2xl font-bold font-display tracking-tight text-institutional-navy shrink-0 group"
          >
            SMU
            <span className="hidden lg:block text-[11px] font-body tracking-wider text-prestige-gold font-semibold uppercase leading-none mt-0.5">
              Singapore Management University
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex gap-6 items-center">
            <a
              href="#admissions"
              className="text-sm font-semibold font-body text-prestige-gold border-b-2 border-prestige-gold pb-1 transition-all"
            >
              Admissions
            </a>
            <a
              href="#programmes"
              className="text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors pb-1"
            >
              Education
            </a>
            <a
              href="#research"
              className="text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors pb-1"
            >
              Research
            </a>
            <a
              href="#events"
              className="text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors pb-1"
            >
              Campus Life
            </a>
            <a
              href="#news"
              className="text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors pb-1"
            >
              News
            </a>
            <a
              href="#footer"
              className="text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors pb-1"
            >
              About
            </a>
          </div>
        </div>

        {/* Action buttons / Search */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Desktop Search Toggle */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search SMU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mr-2 px-3 py-1 text-sm border border-surface-tan rounded-md focus:outline-none focus:border-prestige-gold bg-white"
                />
              )}
            </AnimatePresence>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-surface-tan/30 transition-all rounded-full text-institutional-navy"
              aria-label="Toggle Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          <div className="hidden sm:block h-8 w-px bg-surface-tan/80 mx-2"></div>

          <button className="hidden sm:block text-sm font-semibold font-body text-institutional-navy hover:text-prestige-gold transition-colors px-4 py-2">
            Login
          </button>

          <a
            href="#apply"
            className="bg-prestige-gold text-white px-5 py-2 rounded text-sm font-bold tracking-wider font-body hover:bg-opacity-95 active:scale-95 transition-all shadow-sm"
          >
            Apply Now
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-institutional-navy hover:bg-surface-tan/30 rounded-full"
            aria-label="Open Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 w-full bg-white border-b border-surface-tan shadow-lg z-40 md:hidden flex flex-col p-6 space-y-4 font-body"
          >
            <a
              href="#admissions"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-bold text-prestige-gold pb-1 border-b border-surface-tan/40"
            >
              Admissions
            </a>
            <a
              href="#programmes"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-institutional-navy hover:text-prestige-gold pb-1 border-b border-surface-tan/40"
            >
              Education
            </a>
            <a
              href="#research"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-institutional-navy hover:text-prestige-gold pb-1 border-b border-surface-tan/40"
            >
              Research
            </a>
            <a
              href="#events"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-institutional-navy hover:text-prestige-gold pb-1 border-b border-surface-tan/40"
            >
              Campus Life
            </a>
            <a
              href="#news"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-institutional-navy hover:text-prestige-gold pb-1 border-b border-surface-tan/40"
            >
              News
            </a>
            <a
              href="#footer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-institutional-navy hover:text-prestige-gold pb-1"
            >
              About
            </a>

            <div className="flex gap-4 pt-4 border-t border-surface-tan">
              <button className="flex-1 text-center py-2.5 border border-institutional-navy text-institutional-navy text-sm font-bold rounded hover:bg-surface-tan/20">
                Login
              </button>
              <a
                href="#apply"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 text-center py-2.5 bg-prestige-gold text-white text-sm font-bold rounded shadow-sm hover:bg-opacity-95"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
