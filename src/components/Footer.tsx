import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#00173A] text-white pt-16 pb-8 border-t border-white/5 font-body text-xs">
      <div className="px-4 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-12 border-b border-white/10">
        
        {/* Brand Column (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <a href="#" className="text-3xl font-bold font-display tracking-tight text-white block">
            SMU
            <span className="block text-xs font-semibold uppercase tracking-wider text-prestige-gold mt-1">
              Singapore Management University
            </span>
          </a>
          <p className="text-surface-dim/80 leading-relaxed text-[13px] max-w-sm">
            A premier university in Asia, SMU is internationally recognized for its world-class research, distinguished seminar-based pedagogy, and vibrant city-campus.
          </p>
          
          <div className="space-y-3.5 text-surface-dim/90 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-prestige-gold shrink-0 mt-0.5" />
              <span>81 Victoria St, Singapore 188065</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-prestige-gold shrink-0" />
              <span>+65 6828 0100</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-prestige-gold shrink-0" />
              <span>admissions@smu.edu.sg</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            <a href="#" className="p-2 bg-white/5 hover:bg-prestige-gold text-white rounded transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-prestige-gold text-white rounded transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-prestige-gold text-white rounded transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-prestige-gold text-white rounded transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-white/5 hover:bg-prestige-gold text-white rounded transition-colors" aria-label="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory 1 - Admissions */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-bold tracking-wider uppercase text-prestige-gold border-b border-white/10 pb-2">
            Admissions
          </h4>
          <ul className="space-y-2.5 text-surface-dim/80">
            <li><a href="#programmes" className="hover:text-prestige-gold transition-colors">Undergraduates</a></li>
            <li><a href="#programmes" className="hover:text-prestige-gold transition-colors">Postgraduates</a></li>
            <li><a href="#programmes" className="hover:text-prestige-gold transition-colors">Professional Education</a></li>
            <li><a href="#events" className="hover:text-prestige-gold transition-colors">Global Summer Programme</a></li>
            <li><a href="#programmes" className="hover:text-prestige-gold transition-colors">Scholarships &amp; Financial Aid</a></li>
          </ul>
        </div>

        {/* Directory 2 - Schools */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-bold tracking-wider uppercase text-prestige-gold border-b border-white/10 pb-2">
            Schools
          </h4>
          <ul className="space-y-2.5 text-surface-dim/80">
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Business <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Accountancy <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Economics <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Computing <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Law <ExternalLink className="w-3 h-3" /></a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors flex items-center gap-1">School of Social Sciences <ExternalLink className="w-3 h-3" /></a></li>
          </ul>
        </div>

        {/* Directory 3 - Research */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-bold tracking-wider uppercase text-prestige-gold border-b border-white/10 pb-2">
            Research
          </h4>
          <ul className="space-y-2.5 text-surface-dim/80">
            <li><a href="#research" className="hover:text-prestige-gold transition-colors">Research Centers</a></li>
            <li><a href="#research" className="hover:text-prestige-gold transition-colors">Digital Transformation</a></li>
            <li><a href="#research" className="hover:text-prestige-gold transition-colors">Growth in Asia</a></li>
            <li><a href="#research" className="hover:text-prestige-gold transition-colors">Sustainable Living</a></li>
            <li><a href="#" className="hover:text-prestige-gold transition-colors">Faculty Directory</a></li>
          </ul>
        </div>

      </div>

      {/* Copyright area */}
      <div className="px-4 md:px-16 max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-surface-dim/60">
        <div>
          &copy; 2026 Singapore Management University. All Rights Reserved.
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          <a href="#" className="hover:text-white transition-colors">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
