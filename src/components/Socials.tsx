import { useState, FormEvent, MouseEvent } from "react";
import { SOCIAL_POSTS_DATA } from "../data";
import { SocialPost } from "../types";
import { Heart, MessageCircle, X, Play, Send, Plus, Smile } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Socials() {
  const [posts, setPosts] = useState<SocialPost[]>(SOCIAL_POSTS_DATA);
  const [selectedPost, setSelectedPost] = useState<SocialPost | null>(null);
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [commentInput, setCommentInput] = useState("");

  const handleLike = (postId: string, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    
    if (likedPostIds.includes(postId)) {
      setLikedPostIds(likedPostIds.filter((id) => id !== postId));
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes - 1 } : p)));
      if (selectedPost?.id === postId) {
        setSelectedPost({ ...selectedPost, likes: selectedPost.likes - 1 });
      }
    } else {
      setLikedPostIds([...likedPostIds, postId]);
      setPosts(posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)));
      if (selectedPost?.id === postId) {
        setSelectedPost({ ...selectedPost, likes: selectedPost.likes + 1 });
      }
    }
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selectedPost && commentInput.trim()) {
      const newComment = { user: "you_smu_student", text: commentInput.trim() };
      const updatedPost = {
        ...selectedPost,
        commentsCount: selectedPost.commentsCount + 1,
        comments: [...selectedPost.comments, newComment],
      };

      setPosts(posts.map((p) => (p.id === selectedPost.id ? updatedPost : p)));
      setSelectedPost(updatedPost);
      setCommentInput("");
    }
  };

  return (
    <section className="py-20 px-4 md:px-16 max-w-7xl mx-auto bg-warm-white">
      <div className="text-center mb-12">
        <span className="text-sm font-bold tracking-widest font-body text-prestige-gold mb-3 block">
          SMU ON SOCIALS
        </span>
        <h2 className="text-4xl md:text-5xl font-bold font-display text-institutional-navy">
          #sgsmu
        </h2>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
        {/* Post 1 (Large Featured - Col 2, Row 2) */}
        <div
          onClick={() => setSelectedPost(posts[0])}
          className="col-span-1 sm:col-span-2 row-span-2 relative overflow-hidden rounded-lg group cursor-pointer shadow-sm border border-surface-tan/30"
        >
          <img
            alt="Students in collaborative discussion"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
            src={posts[0].image}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 text-prestige-gold rounded-full flex items-center justify-center group-hover:scale-110 active:scale-95 transition-all shadow-md">
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white font-body text-xs z-10 bg-black/30 backdrop-blur-xs p-3 rounded">
            <span>Brainstorming sessions at Li Ka Shing Library</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4 fill-current text-red-500" /> {posts[0].likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" /> {posts[0].commentsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Post 2 (Small Staircase - Col 1, Row 1) */}
        <div
          onClick={() => setSelectedPost(posts[1])}
          className="relative overflow-hidden rounded-lg group cursor-pointer shadow-sm border border-surface-tan/30"
        >
          <img
            alt="Library spiral staircase"
            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
            src={posts[1].image}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-4 text-white font-body text-sm font-semibold transition-opacity duration-300">
              <span className="flex items-center gap-1">
                <Heart className={`w-4 h-4 ${likedPostIds.includes(posts[1].id) ? "fill-current text-red-500" : ""}`} /> {posts[1].likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" /> {posts[1].commentsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Post 3 (Small Coffee cup - Col 1, Row 1) */}
        <div
          onClick={() => setSelectedPost(posts[2])}
          className="relative overflow-hidden rounded-lg group cursor-pointer shadow-sm border border-surface-tan/30"
        >
          <img
            alt="Red SMU coffee cup in green campus surrounding"
            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
            src={posts[2].image}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-4 text-white font-body text-sm font-semibold transition-opacity duration-300">
              <span className="flex items-center gap-1">
                <Heart className={`w-4 h-4 ${likedPostIds.includes(posts[2].id) ? "fill-current text-red-500" : ""}`} /> {posts[2].likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" /> {posts[2].commentsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Post 4 (Wide Auditorium - Col 2, Row 1) */}
        <div
          onClick={() => setSelectedPost(posts[3])}
          className="col-span-1 sm:col-span-2 relative overflow-hidden rounded-lg group cursor-pointer shadow-sm border border-surface-tan/30"
        >
          <img
            alt="Wide cinematic shot of a university lecture hall"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            src={posts[3].image}
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 flex items-center gap-4 text-white font-body text-sm font-semibold transition-opacity duration-300">
              <span className="flex items-center gap-1">
                <Heart className={`w-4 h-4 ${likedPostIds.includes(posts[3].id) ? "fill-current text-red-500" : ""}`} /> {posts[3].likes}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" /> {posts[3].commentsCount}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => setSelectedPost(posts[0])}
          className="bg-surface-tan text-institutional-navy px-8 py-3 hover:bg-prestige-gold hover:text-white transition-all font-bold text-sm tracking-wide rounded cursor-pointer"
        >
          LOAD MORE +
        </button>
      </div>

      {/* Social Reader Popover */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white text-institutional-navy rounded-lg max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl z-10 border border-surface-tan overflow-hidden max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 text-white bg-black/40 hover:bg-black/60 rounded-full transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column - Big Image */}
              <div className="bg-black relative flex items-center h-[300px] md:h-[500px]">
                <img
                  src={selectedPost.image}
                  alt="Post content"
                  className="w-full h-full object-cover"
                />
                {selectedPost.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-14 h-14 text-white fill-white bg-black/20 p-2.5 rounded-full" />
                  </div>
                )}
              </div>

              {/* Right Column - Comments & Interactions */}
              <div className="flex flex-col justify-between h-[350px] md:h-[500px] bg-white font-body">
                {/* Header info */}
                <div className="p-4 border-b border-surface-tan/40 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-prestige-gold text-white font-bold text-xs flex items-center justify-center font-display">
                      SMU
                    </div>
                    <div>
                      <span className="font-bold text-xs">singaporemanagementuniversity</span>
                      <span className="block text-[10px] text-on-surface-variant font-medium">Li Ka Shing Library, Singapore</span>
                    </div>
                  </div>
                </div>

                {/* Content description & thread */}
                <div className="p-4 overflow-y-auto flex-1 space-y-4 text-xs max-h-[180px] md:max-h-[300px]">
                  {/* Caption */}
                  <div className="flex gap-2 items-start">
                    <div className="w-6 h-6 rounded-full bg-prestige-gold text-white font-bold text-[10px] shrink-0 flex items-center justify-center font-display mt-0.5">
                      SMU
                    </div>
                    <div>
                      <span className="font-bold mr-1.5">singaporemanagementuniversity</span>
                      <span className="text-on-surface-variant whitespace-pre-wrap">{selectedPost.caption}</span>
                    </div>
                  </div>

                  <hr className="border-surface-tan/30" />

                  {/* Comment list */}
                  <div className="space-y-3.5">
                    {selectedPost.comments.map((comment, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start">
                        <div className="w-6 h-6 rounded-full bg-surface-tan/60 text-institutional-navy font-bold text-[10px] shrink-0 flex items-center justify-center font-display uppercase mt-0.5">
                          {comment.user.slice(0, 2)}
                        </div>
                        <div>
                          <span className="font-bold mr-1.5">{comment.user}</span>
                          <span className="text-on-surface-variant">{comment.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action panel & post comment inputs */}
                <div className="p-4 border-t border-surface-tan/40 space-y-3 bg-warm-white">
                  <div className="flex justify-between items-center">
                    <div className="flex gap-4">
                      <button
                        onClick={(e) => handleLike(selectedPost.id, e)}
                        className="hover:scale-108 transition-transform cursor-pointer"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            likedPostIds.includes(selectedPost.id) ? "fill-current text-red-500" : "text-institutional-navy"
                          }`}
                        />
                      </button>
                      <button className="hover:scale-108 transition-transform cursor-pointer">
                        <MessageCircle className="w-5 h-5 text-institutional-navy" />
                      </button>
                    </div>
                    <span className="text-[11px] font-bold text-prestige-gold">#sgsmu</span>
                  </div>

                  <div className="text-xs font-bold">
                    {selectedPost.likes.toLocaleString()} likes
                  </div>

                  {/* Form */}
                  <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
                    <Smile className="w-4 h-4 text-on-surface-variant" />
                    <input
                      type="text"
                      placeholder="Add a comment as prospective student..."
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      className="flex-1 bg-white border border-surface-tan rounded-md px-3 py-1 text-xs focus:outline-none focus:border-prestige-gold"
                    />
                    <button
                      type="submit"
                      disabled={!commentInput.trim()}
                      className="p-1 bg-prestige-gold text-white hover:bg-opacity-95 rounded disabled:opacity-40"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
