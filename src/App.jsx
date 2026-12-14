import React from "react";
import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#26231E]">
      <NavBar />
      <main className="flex-1">
        <HeroSection />
        <ArticleSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
