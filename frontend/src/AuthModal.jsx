import { login, register } from "./api";
import { useState, useEffect, useRef } from "react";
import { FiX, FiEye, FiEyeOff } from "react-icons/fi";

const emptyForm = { rollNumber: "", email: "", password: "", terms: false };

const AuthModal = ({ onLogin, onClose, notice }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(notice);
  const [busy, setBusy] = useState(false);
  const request = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      request.current?.abort();
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setError("");
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setRole("Student");
    setShowPassword(false);
    setFormData({ ...emptyForm, email: formData.email });
    setMessage("");
    setError("");
  };

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setError("");
    setMessage("");

    try {
      if (isLogin) {
        const user = await login(formData.email, formData.password, role, controller.signal);
        onLogin(user);
      } else {
        await register(formData, controller.signal);
        toggleForm();
        setMessage("Registration submitted. You can log in after an administrator approves your account.");
      }
    } catch (err) {
      if (!controller.signal.aborted) setError(err.message);
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  };

  const inputStyle = `
  auth-input w-full rounded-xl border border-white/20
  bg-transparent px-4 py-3 text-sm text-white
  placeholder:text-white/40 outline-none
  focus:border-orange-300 focus:bg-transparent
  caret-white transition-all duration-300
`;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center
             justify-center bg-black/20 backdrop-blur-[5px] p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px]
                   max-h-[95vh] overflow-y-auto overscroll-contain
                   rounded-[24px] border border-white/20
                   p-7 sm:p-9 text-white shadow-2xl"
        style={{
          background:
            "linear-gradient(155deg, #AD4719 0%, #131313 85%)",
        }}
      >
        {/* Close Button */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close authentication popup"
          className="absolute right-5 top-5 text-white/60
                     hover:text-white transition-colors"
        >
          <FiX size={24} />
        </button>

        {/* CodePulse SRIT Logo */}

        <h1 className="text-center text-3xl font-black tracking-tighter">
          CodePulse SRIT<span className="text-orange-300"></span>
        </h1>

        <div className="my-6 h-px bg-white/15" />

        {/* Heading */}

        <h2
          id="auth-title"
          className="text-center text-[27px] font-semibold tracking-tight"
        >
          {isLogin ? "Welcome back" : "Create your account"}
        </h2>

        <p className="mt-2 text-center text-sm text-white/65">
          {isLogin
            ? "Select your role to continue to CodePulse SRIT."
            : "Start your programming journey with CodePulse SRIT."}
        </p>

        {/* Role Selection */}

        {isLogin ? (
          <div
            className="mt-6 flex gap-1 rounded-xl border
                       border-white/15 bg-black/20 p-1.5"
          >
            {["Admin", "Faculty", "Student"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleRoleChange(item)}
                disabled={busy}
                aria-pressed={role === item}
                className={`flex-1 rounded-lg py-2.5 text-sm
                  font-medium transition-all duration-300
                  ${
                    role === item
                      ? "bg-white text-[#AD4719] shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        ) : (
          <p
            className="mt-6 text-center text-[11px]
                       font-semibold tracking-[2px]
                       text-orange-200"
          >
            STUDENT REGISTRATION
          </p>
        )}

        {/* Authentication Form */}

        <form onSubmit={handleSubmit} aria-busy={busy} className="mt-5 space-y-4">

          {/* Roll Number - Registration Only */}

          {!isLogin && (
            <div>
              <label
                htmlFor="rollNumber"
                className="mb-2 block text-sm font-medium"
              >
                Roll Number
              </label>

              <input
                id="rollNumber"
                type="text"
                name="rollNumber"
                maxLength={30}
                disabled={busy}
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Enter your roll number"
                className={inputStyle}
                required
              />
            </div>
          )}

          {/* Email Address */}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              autoComplete="username"
              disabled={busy}
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={inputStyle}
              required
            />
          </div>

          {/* Password */}

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete={isLogin ? "current-password" : "new-password"}
                disabled={busy}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`${inputStyle} pr-12`}
                required
              />

              <button
                type="button"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2
                           -translate-y-1/2 text-white/60
                           hover:text-white"
              >
                {showPassword ? (
                  <FiEyeOff size={18} />
                ) : (
                  <FiEye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Terms and Conditions - Registration Only */}

          {!isLogin && (
            <label
              className="flex cursor-pointer items-center
                         gap-2 text-xs text-white/70"
            >
              <input
                type="checkbox"
                name="terms"
                disabled={busy}
                checked={formData.terms}
                onChange={handleChange}
                className="h-4 w-4 accent-[#AD4719]"
                required
              />

              I agree to the Terms & Conditions.
            </label>
          )}

          {error && (
            <p role="alert" className="rounded-xl border border-red-200/30 bg-red-950/40 px-4 py-3 text-sm leading-5 text-red-100">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm leading-5 text-orange-100">
              {message}
            </p>
          )}

          {/* Submit Button */}

          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center
                       gap-2 rounded-xl bg-white py-3.5
                       text-sm font-bold text-[#131313]
                       transition-all duration-300
                       hover:bg-orange-100 active:scale-[0.98]
                       disabled:cursor-not-allowed
                       disabled:opacity-50
                       disabled:hover:bg-white
                       disabled:active:scale-100"
          >
            {busy ? (isLogin ? "Signing in…" : "Creating account…") :
              isLogin ? `Login as ${role}` : "Create Account"}
          </button>
        </form>

        {/* Switch Between Registration and Login */}

        <p className="mt-6 text-center text-sm text-white/60">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            disabled={busy}
            onClick={toggleForm}
            className="ml-2 font-semibold text-orange-300
                       hover:text-orange-200 hover:underline"
          >
            {isLogin ? "Register as Student" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;