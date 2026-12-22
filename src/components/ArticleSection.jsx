import { useState, useEffect } from "react";
import axios from "axios";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BlogCard } from "./BlogCard";

const categories = ["Highlight", "Cat", "Inspiration", "General"];
const API_URL = "https://blog-post-project-api.vercel.app/posts";

function formatPostDate(isoDate) {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ArticleSection() {
  const [category, setCategory] = useState("Highlight");
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Debounce คำค้นหาไม่ให้ยิง API ถี่เกินไปตอนพิมพ์
  useEffect(() => {
    const timer = setTimeout(() => {
      const nextKeyword = keyword.trim();
      // คำค้นหาไม่เปลี่ยน ไม่ต้องล้างรายการ เพราะจะไม่มีการยิง API ใหม่
      if (nextKeyword === debouncedKeyword) return;

      setDebouncedKeyword(nextKeyword);
      setPosts([]);
      setPage(1);
      setHasMore(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [keyword, debouncedKeyword]);

  const handleSelectCategory = (nextCategory) => {
    setCategory(nextCategory);
    setPosts([]);
    setPage(1);
    setHasMore(true);
  };

  useEffect(() => {
    let isCancelled = false;

    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const params = {
          page,
          limit: 6,
        };
        if (category !== "Highlight") {
          params.category = category;
        }
        if (debouncedKeyword) {
          params.keyword = debouncedKeyword;
        }

        const response = await axios.get(API_URL, { params });
        if (isCancelled) return;

        const fetchedPosts = response.data.posts || [];
        setPosts((prevPosts) =>
          page === 1 ? fetchedPosts : [...prevPosts, ...fetchedPosts]
        );

        const currentPage = response.data.currentPage ?? page;
        const totalPages = response.data.totalPages ?? 1;
        setHasMore(currentPage < totalPages);
      } catch (error) {
        if (!isCancelled) {
          console.error("Error fetching posts:", error);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      isCancelled = true;
    };
  }, [page, category, debouncedKeyword]);

  const handleLoadMore = () => {
    if (!isLoading && hasMore) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  return (
    <section className="w-full bg-[#F9F8F6] px-6 lg:px-[120px] pb-16 flex justify-center">
      <div className="w-full max-w-[1200px]">
        <h2 className="text-2xl font-semibold text-[#26231E] mb-6">
          Latest articles
        </h2>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 bg-[#EFEEEB] p-4 rounded-2xl">
          {/* Desktop Category Buttons */}
          <div className="hidden md:flex space-x-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                disabled={category === cat}
                onClick={() => handleSelectCategory(cat)}
                className={`px-4 py-3 transition-colors rounded-sm text-sm font-medium ${
                  category === cat
                    ? "bg-[#DAD6D1] text-[#26231E]"
                    : "text-muted-foreground hover:bg-[#F9F8F6] cursor-pointer"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-[320px]">
            <Input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search"
              className="h-11 pr-10 rounded-lg bg-white border-[#DAD6D1] text-sm placeholder:text-[#75716B]"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Mobile Category Select */}
          <div className="md:hidden w-full flex flex-col gap-1.5">
            <span className="text-sm text-[#75716B]">Category</span>
            <Select value={category} onValueChange={handleSelectCategory}>
              <SelectTrigger className="w-full h-11 rounded-lg bg-white border-[#DAD6D1] text-sm text-[#75716B]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              id={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={formatPostDate(post.date)}
            />
          ))}
        </div>

        {!isLoading && posts.length === 0 && (
          <p className="text-center text-sm text-[#75716B] py-10">
            No articles found.
          </p>
        )}

        {/* View More Button */}
        {hasMore && (
          <div className="text-center mt-8">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="text-sm font-medium text-[#26231E] underline hover:text-muted-foreground disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? "Loading..." : "View more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ArticleSection;
