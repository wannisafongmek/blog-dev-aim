import { NavLink, useNavigate } from "react-router-dom";
import {
  NotebookPen,
  FolderKanban,
  User,
  Bell,
  KeyRound,
  ExternalLink,
  LogOut,
} from "lucide-react";

const adminNavItems = [
  { to: "/admin/articles", label: "Article management", icon: NotebookPen },
  { to: "/admin/categories", label: "Category management", icon: FolderKanban },
  { to: "/admin/profile", label: "Profile", icon: User },
  { to: "/admin/notifications", label: "Notification", icon: Bell },
  { to: "/admin/reset-password", label: "Reset password", icon: KeyRound },
];

function AdminLayout({ title, action, children }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-[#F9F8F6] text-[#26231E]">
      <aside className="w-[280px] shrink-0 bg-[#EFEEEB] border-r border-[#DAD6D1] flex flex-col justify-between">
        <div>
          <div className="px-6 pt-12 pb-8">
            <div className="text-2xl font-bold tracking-tight inline-flex items-baseline">
              <span>hh</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#12B379] ml-0.5" />
            </div>
            <p className="text-sm font-semibold text-[#F2B68C] mt-1">
              Admin panel
            </p>
          </div>

          <nav className="flex flex-col" aria-label="Admin menu">
            {adminNavItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-4 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#DAD6D1] text-[#26231E]"
                      : "text-[#75716B] hover:bg-[#DAD6D1]/50 hover:text-[#26231E]"
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#DAD6D1]">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-[#75716B] hover:text-[#26231E] cursor-pointer"
          >
            <ExternalLink className="w-5 h-5 shrink-0" />
            <span>hh. website</span>
          </button>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-[#75716B] hover:text-red-600 border-t border-[#DAD6D1] cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-24 bg-white border-b border-[#DAD6D1] px-8 lg:px-14 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-[#26231E]">{title}</h1>
          {action}
        </header>

        <main className="flex-1 px-8 lg:px-14 py-10">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
