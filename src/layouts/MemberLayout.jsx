import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { User, KeyRound } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const PROFILE_STORAGE_KEY = "blog_mock_profile";
const DEFAULT_AVATAR =
  "https://api.dicebear.com/9.x/thumbs/svg?seed=ThomsonMember";

const memberNavItems = [
  { to: "/profile", label: "Profile", icon: User },
  { to: "/reset-password", label: "Reset password", icon: KeyRound },
];

function MemberLayout({ title, children }) {
  const [memberSummary, setMemberSummary] = useState({
    name: "Moodeng ja",
    avatar: DEFAULT_AVATAR,
  });

  useEffect(() => {
    const syncProfile = () => {
      try {
        const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setMemberSummary({
            name: parsed.name || "Moodeng ja",
            avatar: parsed.avatar || DEFAULT_AVATAR,
          });
        }
      } catch (error) {
        console.error("Failed to sync member summary:", error);
      }
    };

    syncProfile();
    window.addEventListener("storage", syncProfile);
    window.addEventListener("profile-updated", syncProfile);
    return () => {
      window.removeEventListener("storage", syncProfile);
      window.removeEventListener("profile-updated", syncProfile);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />

      <main className="flex-1 w-full max-w-[1040px] mx-auto px-6 lg:px-10 py-10">
        {/* Header row matching Figma: avatar + name on left, page title beside/aligned */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-44 shrink-0 flex items-center gap-3">
            <img
              src={memberSummary.avatar || DEFAULT_AVATAR}
              alt={memberSummary.name}
              className="w-10 h-10 rounded-full object-cover bg-[#EFEEEB]"
            />
            <span className="text-sm font-medium text-[#75716B] truncate">
              {memberSummary.name}
            </span>
          </div>
          <h1 className="text-xl font-semibold text-[#26231E]">{title}</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Clean borderless sidebar */}
          <aside className="w-full md:w-44 shrink-0">
            <nav className="flex md:flex-col gap-2" aria-label="Member menu">
              {memberNavItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition ${
                      isActive
                        ? "text-[#26231E] font-semibold"
                        : "text-[#75716B] hover:text-[#26231E]"
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>

          {/* Soft gray form card without border */}
          <section className="flex-1 w-full bg-[#EFEEEB] rounded-2xl p-6 md:p-10">
            {children}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default MemberLayout;
