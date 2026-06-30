import { useState, useMemo } from "react";
import { NEWS_ARTICLES_DATA } from "../data";
import { NewsArticle } from "../types";
import { ArrowRight, X, Calendar, User, Search, Share2, Sparkles, Filter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function NewsUpdates() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    return NEWS_ARTICLES_DATA.filter((article) => {
      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            article.content.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleShare = (articleId: string) => {
    setCopiedId(articleId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="news" className="py-20 px-4 md:px-16 max-w-7xl mx-auto bg-warm-white">
      {/* Title Header with Mobile Search/Filter Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
            NEWS &amp; HIGHLIGHTS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-institutional-navy">
            Keep Up with our Latest Updates
          </h2>
        </div>

        {/* Desktop Browse link */}
        <a
          href="#news"
          className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-institutional-navy hover:text-prestige-gold transition-colors font-body"
        >
          Browse all articles <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 border-b border-surface-tan pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-prestige-gold mr-1" />
          {["All", "SMU News", "SMU Engage", "SMU Blog"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 text-xs font-bold font-body transition-all rounded ${
                selectedCategory === cat
                  ? "bg-institutional-navy text-white shadow-sm"
                  : "bg-surface-tan/30 text-institutional-navy hover:bg-surface-tan/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search news..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 pl-9 pr-4 py-1.5 text-xs border border-surface-tan rounded focus:outline-none focus:border-prestige-gold bg-white"
          />
          <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-on-surface-variant/75" />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article) => (
            <motion.article
              layout
              key={article.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-white border border-surface-tan hover:shadow-lg hover:border-prestige-gold/40 transition-all flex flex-col justify-between overflow-hidden group rounded"
            >
              <div
                onClick={() => setSelectedArticle(article)}
                className="cursor-pointer"
              >
                {/* News Image container with Zoom effect */}
                <div className="aspect-video overflow-hidden bg-surface-tan relative">
                  <img
                    alt={article.title}
                    src={article.image}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-institutional-navy/90 text-white text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 font-body shadow-sm">
                    {article.category}
                  </div>
                </div>

                <div className="p-5">
                  <h4 className="text-base font-bold font-display text-institutional-navy mb-4 group-hover:text-prestige-gold transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-xs font-body text-on-surface-variant leading-relaxed line-clamp-2 mb-2">
                    {article.content}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-surface-tan/30 flex justify-between items-center text-xs text-on-surface-variant/80 font-body mt-auto">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-prestige-gold" /> {article.date}
                </span>
                <span className="font-semibold text-institutional-navy bg-surface-tan/40 px-2 py-0.5 rounded">
                  {article.category}
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {filteredArticles.length === 0 && (
          <div className="col-span-full text-center py-12 text-on-surface-variant font-body">
            No updates found matching your search term or category.
          </div>
        )}
      </div>

      {/* Reader Dialog Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-2xl w-full p-8 shadow-2xl z-10 border border-surface-tan overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 text-institutional-navy/60 hover:text-institutional-navy hover:bg-surface-tan/30 rounded-full transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-56 -mx-8 -mt-8 mb-6 overflow-hidden">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/40"></div>
                <div className="absolute top-4 left-8 bg-prestige-gold text-white text-xs uppercase font-bold tracking-widest px-3 py-1.5 font-body shadow-md">
                  {selectedArticle.category}
                </div>
              </div>

              <div className="space-y-4 font-body">
                <div className="flex items-center gap-6 text-xs text-on-surface-variant font-medium">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-prestige-gold" /> {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-prestige-gold" /> Written by {selectedArticle.author}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold font-display text-institutional-navy leading-snug">
                  {selectedArticle.title}
                </h3>

                <hr className="border-surface-tan/50" />

                <div className="text-sm text-on-surface-variant leading-relaxed space-y-4 pt-2">
                  <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-prestige-gold first-letter:font-display first-letter:float-left first-letter:mr-2">
                    {selectedArticle.content}
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                  </p>
                  <blockquote className="border-l-4 border-prestige-gold pl-4 py-2 italic bg-warm-white text-institutional-navy font-medium">
                    "SMU continues to foster leadership, practical enterprise knowledge, and global community outreach frameworks across all fields of study."
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-surface-tan/50 flex justify-between items-center">
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <Sparkles className="w-4 h-4 text-prestige-gold" /> Official Press Release
                  </div>

                  <button
                    onClick={() => handleShare(selectedArticle.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-prestige-gold hover:text-institutional-navy transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    {copiedId === selectedArticle.id ? "Link Copied!" : "Share Article"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
