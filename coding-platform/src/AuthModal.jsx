import { useState, useEffect, useRef } from "react";

import {
  FiX,
  FiEye,
  FiEyeOff,
  FiCheck,
  FiShield,
} from "react-icons/fi";

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);

  // Human Verification States
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const verificationTimer = useRef(null);

  const [formData, setFormData] = useState({
    rollNumber: "",
    email: "",
    password: "",
    terms: false,
  });

  // Reset Human Verification
  const resetVerification = () => {
    clearTimeout(verificationTimer.current);
    setIsVerifying(false);
    setIsVerified(false);
  };

  // Reset Modal
  useEffect(() => {
    if (isOpen) {
      setIsLogin(false);
      setRole("Student");
      setShowPassword(false);

      resetVerification();

      setFormData({
        rollNumber: "",
        email: "",
        password: "",
        terms: false,
      });
    }

    return () => {
      clearTimeout(verificationTimer.current);
    };
  }, [isOpen]);

  // Close Modal Using Escape Key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Handle Input Fields
  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Switch Registration and Login
  const toggleForm = () => {
    setIsLogin((prev) => !prev);
    setRole("Student");
    setShowPassword(false);

    resetVerification();

    setFormData({
      rollNumber: "",
      email: "",
      password: "",
      terms: false,
    });
  };

  // Handle Role Selection
  const handleRoleChange = (selectedRole) => {
    if (selectedRole === role) return;

    setRole(selectedRole);
    resetVerification();
  };

  // Human Verification Animation
  const handleVerification = () => {
    if (isVerifying || isVerified) return;

    setIsVerifying(true);

    verificationTimer.current = setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
    }, 1600);
  };

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin && !isVerified) {
      alert("Please complete human verification.");
      return;
    }

    // Backend API integration will be added here.

    alert("Authentication API is not connected yet.");
  };

  if (!isOpen) return null;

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
                   max-h-[95vh] overflow-y-auto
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

        {/* CODEDEX Logo */}

        <h1 className="text-center text-3xl font-black tracking-tighter">
          CODEDEX<span className="text-orange-300"></span>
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
            ? "Select your role to continue to CODEDEX."
            : "Start your programming journey with CODEDEX."}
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

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">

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

          {/* Human Verification - Login Only */}

          {isLogin && (
            <button
              type="button"
              onClick={handleVerification}
              disabled={isVerifying || isVerified}
              className={`flex w-full items-center gap-3
                rounded-xl border p-4 text-left
                transition-all duration-300
                ${
                  isVerified
                    ? "border-green-500/50 bg-green-950/40"
                    : "border-white/20 bg-[#161616] hover:border-white/40"
                }
                ${
                  isVerifying
                    ? "cursor-wait"
                    : isVerified
                    ? "cursor-default"
                    : "cursor-pointer"
                }`}
            >
              {/* Verification Checkbox */}

              <div className="flex h-7 w-7 shrink-0 items-center justify-center">

                {isVerifying ? (
                  // Loading Spinner

                  <div
                    className="h-7 w-7 animate-spin rounded-full
                               border-[3px] border-white/20
                               border-t-orange-400"
                  />
                ) : isVerified ? (
                  // Green Success Tick

                  <div
                    className="flex h-7 w-7 items-center justify-center
                               rounded-full bg-green-500 text-white
                               shadow-lg shadow-green-500/20"
                  >
                    <FiCheck size={20} strokeWidth={3} />
                  </div>
                ) : (
                  // Default Checkbox

                  <div
                    className="h-6 w-6 rounded-[4px]
                               border-2 border-white/50"
                  />
                )}
              </div>

              {/* Verification Status */}

              <div className="flex-1" aria-live="polite">
                <p
                  className={`text-sm font-medium
                    ${
                      isVerified
                        ? "text-green-400"
                        : "text-white"
                    }`}
                >
                  {isVerifying
                    ? "Verifying..."
                    : isVerified
                    ? "Verification successful"
                    : "Verify you are human"}
                </p>

                <p className="mt-1 text-[10px] text-white/40">
                  {isVerifying
                    ? "Checking verification..."
                    : isVerified
                    ? "Demo verification completed"
                    : "Security verification"}
                </p>
              </div>

              {/* Security Icon */}

              <div className="flex shrink-0 flex-col items-center">
                <FiShield
                  size={28}
                  className={
                    isVerified
                      ? "text-green-400"
                      : "text-orange-300"
                  }
                />

                <span
                  className="mt-1 text-[8px] font-semibold
                             tracking-wide text-white/50"
                >
                  CODEDEX
                </span>

                <span className="text-[7px] text-white/40">
                  SECURITY
                </span>
              </div>
            </button>
          )}

          {/* Terms and Conditions - Registration Only */}

          {!isLogin && (
            <label
              className="flex cursor-pointer items-center
                         gap-2 text-xs text-white/70"
            >
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
                className="h-4 w-4 accent-[#AD4719]"
                required
              />

              I agree to the Terms & Conditions.
            </label>
          )}

          {/* Submit Button */}

          <button
            type="submit"
            disabled={isLogin && !isVerified}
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
            {isLogin ? `Login as ${role}` : "Create Account"}
          </button>
        </form>

        {/* Switch Between Registration and Login */}

        <p className="mt-6 text-center text-sm text-white/60">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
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