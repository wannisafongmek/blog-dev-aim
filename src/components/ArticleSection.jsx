import React, { useState } from "react";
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
import { blogPosts } from "../data/blogPosts";

const categories = ["Highlight", "Cat", "Inspiration", "General"];

function ArticleSection() {
  const [category, setCategory] = useState("Highlight");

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
                onClick={() => setCategory(cat)}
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
              placeholder="Search"
              className="h-11 pr-10 rounded-lg bg-white border-[#DAD6D1] text-sm placeholder:text-[#75716B]"
            />
            <Search className="w-4 h-4 text-[#75716B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Mobile Category Select */}
          <div className="md:hidden w-full flex flex-col gap-1.5">
            <span className="text-sm text-[#75716B]">Category</span>
            <Select
              value={category}
              onValueChange={(value) => setCategory(value)}
            >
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
          {blogPosts.map((post) => (
            <BlogCard
              key={post.id}
              image={post.image}
              category={post.category}
              title={post.title}
              description={post.description}
              author={post.author}
              date={post.date}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ArticleSection;
