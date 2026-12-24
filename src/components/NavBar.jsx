import { useNavigate, Link } from "react-router-dom";
import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function NavBar() {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-white border-b border-[#EFEEEB] px-6 lg:px-[120px] py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <Link
        to="/"
        className="text-xl font-bold tracking-tight text-[#26231E] inline-flex items-baseline"
      >
        <span>Thomson P</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5" />
      </Link>

      {/* Desktop Actions */}
      <div className="hidden md:flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="px-6 py-2.5 rounded-full border border-[#DAD6D1] bg-white text-sm font-medium text-[#26231E] hover:bg-[#F9F8F6] transition cursor-pointer"
        >
          Log in
        </button>
        <button
          type="button"
          onClick={() => navigate("/signup")}
          className="px-6 py-2.5 rounded-full bg-[#26231E] text-sm font-medium text-white hover:bg-black transition cursor-pointer"
        >
          Sign up
        </button>
      </div>

      {/* Mobile Hamburger + Dropdown Menu */}
      <div className="md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Open menu"
            className="p-2 text-[#26231E] rounded-md hover:bg-[#F9F8F6] transition cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={12}
            className="w-[calc(100vw-3rem)] max-w-sm p-6 rounded-xl bg-white border border-[#EFEEEB] shadow-md flex flex-col gap-4"
          >
            <DropdownMenuItem
              onSelect={() => navigate("/login")}
              className="w-full justify-center py-3.5 rounded-full border border-[#DAD6D1] bg-white text-sm font-medium text-[#26231E] focus:bg-[#F9F8F6] focus:text-[#26231E] transition cursor-pointer"
            >
              Log in
            </DropdownMenuItem>

            <DropdownMenuItem
              onSelect={() => navigate("/signup")}
              className="w-full justify-center py-3.5 rounded-full bg-[#26231E] text-sm font-medium text-white focus:bg-black focus:text-white transition cursor-pointer"
            >
              Sign up
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default NavBar;

