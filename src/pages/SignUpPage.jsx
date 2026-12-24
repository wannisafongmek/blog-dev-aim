import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const MOCK_TAKEN_EMAILS = ["test@example.com", "aim@example.com"];

function SignUpPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const email = form.email.trim().toLowerCase();

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.username.trim()) nextErrors.username = "Username is required.";

    if (!email) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    } else if (MOCK_TAKEN_EMAILS.includes(email)) {
      nextErrors.email = "This email is already in use.";
    }

    if (!form.password) {
      nextErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSuccess(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <NavBar />

      <main className="flex-1 flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-[440px] bg-[#EFEEEB] p-8 rounded-2xl border border-[#DAD6D1]">
          {isSuccess ? (
            <div className="text-center py-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h1 className="text-2xl font-semibold text-[#26231E] mb-2">
                Registration successful
              </h1>
              <p className="text-sm text-[#75716B] mb-6">
                Your account has been created. Click Continue to proceed.
              </p>
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer"
              >
                Continue
              </button>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-semibold text-[#26231E] mb-6 text-center">
                Sign up
              </h1>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label className="block text-sm font-medium text-[#26231E] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#26231E] mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={form.username}
                    onChange={(e) =>
                      setForm({ ...form, username: e.target.value })
                    }
                    placeholder="Choose a username"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
                  />
                  {errors.username && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.username}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#26231E] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#26231E] mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    placeholder="At least 6 characters"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DAD6D1] text-sm"
                  />
                  {errors.password && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#26231E] text-white text-sm font-medium hover:bg-black cursor-pointer mt-2"
                >
                  Sign up
                </button>
              </form>

              <p className="text-sm text-[#75716B] text-center mt-5">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-[#26231E] font-medium underline"
                >
                  Log in
                </Link>
              </p>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default SignUpPage;
