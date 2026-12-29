import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import NavBar from "./components/NavBar";
import HeroSection from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import Footer from "./components/Footer";
import ViewPostPage from "./pages/ViewPostPage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import NotFoundPage from "./pages/NotFoundPage";
import { Navigate } from "react-router-dom";
import AdminArticlesPage from "./pages/admin/AdminArticlesPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import AdminNotificationsPage from "./pages/admin/AdminNotificationsPage";
import AdminResetPasswordPage from "./pages/admin/AdminResetPasswordPage";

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
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/admin" element={<Navigate to="/admin/articles" replace />} />
        <Route path="/admin/articles" element={<AdminArticlesPage />} />
        <Route path="/admin/categories" element={<AdminCategoriesPage />} />
        <Route path="/admin/profile" element={<AdminProfilePage />} />
        <Route path="/admin/notifications" element={<AdminNotificationsPage />} />
        <Route path="/admin/reset-password" element={<AdminResetPasswordPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
