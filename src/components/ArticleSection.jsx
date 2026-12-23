import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  const [category, setCategory] = useState("Highlight");
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // State สำหรับ Search Suggestion Dropdown
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSelectCategory = (nextCategory) => {
    setCategory(nextCategory);
    setPosts([]);
    setPage(1);
    setHasMore(true);
  };

  const handleSearchChange = (e) => {
    const nextKeyword = e.target.value;
    setSearchKeyword(nextKeyword);
    if (!nextKeyword.trim()) {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  // โหลดบทความหลักตาม Category และ Page
  useEffect(() => {
    let isCancelled = false;

    const fetchPosts = async () => {
      setIsLoading(true);
      try {
        const params = { page, limit: 6 };
        if (category !== "Highlight") {
          params.category = category;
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
        if (!isCancelled) console.error("Error fetching posts:", error);
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    };

    fetchPosts();
    return () => {
      isCancelled = true;
    };
  }, [page, category]);

  // ค้นหาบทความสำหรับ Dropdown ใต้ช่อง Search
  useEffect(() => {
    const trimmed = searchKeyword.trim();
    if (!trimmed) return;

    let isCancelled = false;
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await axios.get(API_URL, {
          params: { keyword: trimmed, limit: 6 },
        });
        if (!isCancelled) {
          setSearchResults(response.data.posts || []);
          setShowDropdown(true);
        }
      } catch (error) {
        if (!isCancelled) console.error("Error searching posts:", error);
      } finally {
        if (!isCancelled) setIsSearching(false);
      }
    }, 300);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [searchKeyword]);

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

          {/* Search Input + Suggestion Dropdown */}
          <div className="relative w-full md:w-[360px]">
            <Input
              type="text"
              value={searchKeyword}
              onFocus={() => searchKeyword.trim() && setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
              onChange={handleSearchChange}
              placeholder="Search"
              className="h-11 pr-10 rounded-lg bg-white border-[#DAD6D1] text-sm placeholder:text-[#75716B]"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

            {showDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-[#DAD6D1] rounded-xl shadow-lg z-30 max-h-72 overflow-y-auto py-1">
                {isSearching ? (
                  <p className="px-4 py-3 text-sm text-[#75716B]">
                    Searching...
                  </p>
                ) : searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => navigate(`/post/${item.id}`)}
                      className="w-full text-left px-4 py-2.5 text-sm text-[#26231E] hover:bg-[#F9F8F6] transition cursor-pointer"
                    >
                      {item.title}
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-[#75716B]">
                    No articles found
                  </p>
                )}
              </div>
            )}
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
