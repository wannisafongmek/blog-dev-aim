import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { toast } from "sonner";
import { Heart, Copy, Check } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import NotFoundPage from "./NotFoundPage";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const API_BASE = "https://blog-post-project-api.vercel.app/posts";

function formatDate(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ViewPostPage() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [comment, setComment] = useState("");
  const [copied, setCopied] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);

  useEffect(() => {
    let active = true;
    const loadPost = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await axios.get(`${API_BASE}/${postId}`);
        if (!active) return;
        const data = res.data?.post || res.data;
        if (!data || !data.title) setNotFound(true);
        else setPost(data);
      } catch {
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadPost();
    return () => {
      active = false;
    };
  }, [postId]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Copied!", {
        description: "This article has been copied to your clipboard",
      });
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Failed to copy link:", error);
      toast.error("Failed to copy link");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
        <NavBar />
        <main className="flex-1 flex items-center justify-center text-[#75716B]">
          Loading article...
        </main>
        <Footer />
      </div>
    );
  }

  if (notFound || !post) return <NotFoundPage />;

  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 lg:px-[120px] py-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-sm text-[#75716B] hover:text-[#26231E] mb-6 cursor-pointer"
        >
          ← Back to articles
        </button>

        <div className="w-full h-[260px] md:h-[460px] rounded-2xl overflow-hidden mb-8 bg-[#EFEEEB]">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#E5F7ED] text-[#12B76A]">
                {post.category}
              </span>
              <span className="text-sm text-[#75716B]">
                {formatDate(post.date)}
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-semibold text-[#26231E] mb-4">
              {post.title}
            </h1>
            <p className="text-base text-[#43403B] mb-6 leading-relaxed">
              {post.description}
            </p>

            {/* ส่วนแปลง Markdown */}
            <div className="markdown text-[#26231E]">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>

            {/* Action Bar: Like, Copy & Social Share */}
            <div className="flex flex-wrap items-center justify-between gap-4 mt-10 bg-[#EFEEEB] p-4 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthDialogOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#DAD6D1] text-sm font-medium text-[#26231E] cursor-pointer"
              >
                <Heart className="w-4 h-4" />
                <span>{post.likes ?? 0}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#DAD6D1] text-sm font-medium text-[#26231E] cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>

                <a
                  href={`https://www.facebook.com/share.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-sm font-bold hover:opacity-90"
                >
                  f
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center text-xs font-bold hover:opacity-90"
                >
                  in
                </a>

                <a
                  href={`https://www.twitter.com/share?&url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Twitter"
                  className="w-9 h-9 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center text-sm font-bold hover:opacity-90"
                >
                  𝕏
                </a>
              </div>
            </div>

            {/* Comment Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthDialogOpen(true);
              }}
              className="mt-8"
            >
              <label className="block text-sm font-medium text-[#26231E] mb-2">
                Comment
              </label>
              <textarea
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What are your thoughts?"
                className="w-full p-3.5 rounded-xl bg-white border border-[#DAD6D1] text-sm"
              />
              <div className="flex justify-end mt-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#26231E] text-sm font-medium text-white hover:bg-black cursor-pointer"
                >
                  Send
                </button>
              </div>
            </form>
          </article>

          <aside className="lg:col-span-4 bg-[#EFEEEB] p-6 rounded-2xl">
            <p className="text-xs text-[#75716B]">Author</p>
            <p className="font-semibold text-[#26231E] mb-2">{post.author}</p>
            <p className="text-sm text-[#75716B]">
              Writer sharing practical thoughts on mindfulness, daily habits,
              and personal growth.
            </p>
          </aside>
        </div>
      </main>
      <Footer />

      <AlertDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Create an account to continue</AlertDialogTitle>
            <AlertDialogDescription>
              Please sign up or log in to like posts or leave a comment.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => setAuthDialogOpen(false)}>
              Create account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default ViewPostPage;
