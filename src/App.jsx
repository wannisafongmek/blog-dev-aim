import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import Footer from "./components/Footer";
import ViewPostPage from "./pages/ViewPostPage";
import SignUpPage from "./pages/SignUpPage"; // เพิ่มตรงนี้
import LoginPage from "./pages/LoginPage";   // เพิ่มตรงนี้
import NotFoundPage from "./pages/NotFoundPage";

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />
      <main className="flex-1">
        <HeroSection />
        <ArticleSection />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Toaster position="bottom-right" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/post/:postId" element={<ViewPostPage />} />
        <Route path="/signup" element={<SignUpPage />} /> {/* เพิ่มตรงนี้ */}
        <Route path="/login" element={<LoginPage />} />   {/* เพิ่มตรงนี้ */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
