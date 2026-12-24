import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const DEMO_USER = {
  email: "demo@example.com",
  password: "password123",
};

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password.trim()) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail !== DEMO_USER.email ||
      password !== DEMO_USER.password
    ) {
      const msg = "Invalid email or password, or account not found.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    localStorage.setItem(
      "blog_auth_user",
      JSON.stringify({ email: normalizedEmail })
    );
    toast.success("Logged in successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />

      <main className="flex-1 flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-[440px] bg-[#EFEEEB] p-8 rounded-2xl border border-[#DAD6D1]">
          <h1 className="text-2xl font-semibold text-[#26231E] mb-6 text-center">
            Log in
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-[#26231E] mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@example.com"
                className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#26231E] mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password123"
                className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer mt-2"
            >
              Log in
            </button>
          </form>

          <p className="text-sm text-[#75716B] text-center mt-5">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#26231E] font-medium underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LoginPage;
