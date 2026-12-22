import { useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-[#26231E] mb-4" />
        <h1 className="text-2xl font-semibold text-[#26231E] mb-6">
          Page Not Found
        </h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="px-8 py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black transition cursor-pointer"
        >
          Go To Homepage
        </button>
      </main>
      <Footer />
    </div>
  );
}

export default NotFoundPage;
