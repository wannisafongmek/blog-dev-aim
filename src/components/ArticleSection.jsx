import React from "react";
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
  return (
    <section className="w-full bg-[#F9F8F6] px-6 lg:px-[120px] pb-16 flex justify-center">
      <div className="w-full max-w-[1200px]">
        <h2 className="text-2xl font-semibold text-[#26231E] mb-6">
          Latest articles
        </h2>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          {/* Desktop Category Buttons */}
          <div className="hidden md:flex space-x-2">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`px-4 py-3 transition-colors rounded-sm text-sm text-muted-foreground font-medium cursor-pointer ${
                  index === 0 ? "bg-[#DAD6D1]" : "bg-muted"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-[320px]">
            <Search className="w-4 h-4 text-[#75716B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <Input
              type="text"
              placeholder="Search"
              className="pl-9 bg-white border-[#DAD6D1]"
            />
          </div>

          {/* Mobile Category Select */}
          <div className="md:hidden w-full flex flex-col gap-1.5">
            <span className="text-xs text-[#75716B]">Category</span>
            <Select defaultValue="Highlight">
              <SelectTrigger className="w-full py-3 rounded-sm text-muted-foreground bg-white border-[#DAD6D1]">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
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
