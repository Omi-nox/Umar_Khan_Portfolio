import { useState, useEffect } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa"; // ✅ Real icons

const API_URL = `${import.meta.env.VITE_API_BASE}/api/likes`;

function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasLiked, setHasLiked] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  // Fetch likes and check localStorage on mount
  useEffect(() => {
    const fetchLikes = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setLikes(data.count);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };
    fetchLikes();

    // Check if user already liked
    const liked = localStorage.getItem("hasLiked") === "true";
    setHasLiked(liked);
  }, []);

  const handleLike = async () => {
    if (loading || hasLiked) return;

    setLoading(true);
    try {
      const res = await fetch(API_URL, { method: "POST" });
      if (!res.ok) throw new Error("Failed to like");
      const data = await res.json();
      setLikes(data.count);

      // Set localStorage flag
      localStorage.setItem("hasLiked", "true");
      setHasLiked(true);

      // Show flash message
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 3000);
    } catch (err) {
      console.error("Like error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-block max-h-[40px]">
      {/* Flash Message */}
      {showMessage && (
        <div className="animate-bounce whitespace-nowrap rounded-full border border-white/25 bg-white px-4 py-2 text-sm font-semibold text-[#050505] shadow-lg shadow-white/10 absolute -top-14 left-1/2 -translate-x-1/2 z-10">
          Thanks for liking!
        </div>
      )}

      {/* Like Button */}
      <button
        onClick={handleLike}
        disabled={loading || hasLiked}
        className={`
          group relative mt-1 flex items-center gap-3 rounded-full
          border bg-gradient-to-r from-[#0c0c0c] to-[#141414] px-6 py-3
          transition-all duration-300
          ${
            hasLiked
              ? "border-white/30 shadow-lg shadow-white/[0.06]"
              : "border-white/15 hover:border-white/35"
          }
          ${
            loading || hasLiked
              ? "cursor-not-allowed opacity-70"
              : "hover:scale-105"
          }
        `}
      >
        {/* Real Icon – Outline when not liked, filled when liked */}
        <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
          {hasLiked ? (
            <FaHeart className="text-white" />
          ) : (
            <FaRegHeart className="text-white/60 group-hover:text-white" />
          )}
        </span>

        <span className="text-xs font-medium text-white md:text-sm">
          {loading ? "..." : hasLiked ? "Liked " : "Leave a like"}
        </span>

        <span className="flex flex-col rounded-full border border-white/10 bg-[#050505] px-3 py-0.5 text-xs text-white/75 md:text-sm">
          {likes}
        </span>
      </button>

      {/* ✅ "people like this" – Button ke neeche */}
      {likes > 0 && (
        <div className="text-center flex mt-4">
          <span className="text-xs text-white/60 sm:text-sm">
            {likes} {likes === 1 ? "person" : "people"} like this
          </span>
        </div>
      )}

      {/* Already liked label */}
      {hasLiked && !showMessage && (
        <div className="whitespace-nowrap text-xs font-medium text-white/75 sm:text-sm absolute -bottom-12 left-1/6   -translate-x-1/2 z-10">
          You already liked this!
        </div>
      )}
    </div>
  );
}

export default LikeButton;