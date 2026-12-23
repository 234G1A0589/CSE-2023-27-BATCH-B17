
import { useState, useRef, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiBriefcase,
  FiBookOpen,
  FiEdit2,
  FiSave,
  FiX,
  FiCamera,
  FiTrash2,
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiCheckCircle,
  FiChevronRight,
  FiCalendar,
  FiClock,
  FiInfo,
  FiActivity,
  FiUsers,
  FiClipboard,
} from "react-icons/fi";

// ================= DUMMY FACULTY PROFILE =================

const initialProfile = {
  facultyId: "FAC001",
  fullName: "Ramesh Kumar",
  email: "ramesh@example.com",
  phone: "9876543210",
  department: "CSE",
  designation: "Assistant Professor",
  qualification: "M.Tech",
  experience: "5",
  specialization: "Programming and Data Structures",
  bio: "Passionate about programming education, coding assessments and student skill development.",
  status: "Active",
  role: "Faculty",
  createdAt: "01/11/2026",
  lastLogin: "01/12/2026 09:30 AM",
};

const initialPassword = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

// ================= COMMON STYLES =================

const panelStyle =
  "rounded-xl border border-gray-200 bg-white p-6";

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  outline-none focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
  disabled:bg-gray-50 disabled:text-gray-500
  transition-all
`;

const labelStyle =
  "mb-2 block text-sm font-medium text-gray-700";

const primaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg bg-[#AD4719]
  px-5 py-3 text-sm font-semibold text-white
  hover:bg-[#913A15] transition-all
  disabled:cursor-not-allowed disabled:opacity-50
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center
  gap-2 rounded-lg border border-gray-200
  bg-white px-4 py-2.5 text-sm font-medium
  text-gray-600 hover:bg-gray-50
`;

// ================= PROFILE FIELD =================

const ProfileField = ({
  label,
  name,
  value,
  onChange,
  disabled = false,
  type = "text",
  icon: Icon,
}) => (
  <div>
    <label htmlFor={name} className={labelStyle}>
      {label}
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${inputStyle} ${Icon ? "pl-10" : ""}`}
      />
    </div>
  </div>
);

// ================= PASSWORD FIELD =================

const PasswordField = ({
  label,
  name,
  value,
  onChange,
  visible,
  onToggle,
  autoComplete,
}) => (
  <div>
    <label htmlFor={name} className={labelStyle}>
      {label}
    </label>

    <div className="relative">
      <FiLock
        size={17}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        id={name}
        name={name}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={`Enter ${label.toLowerCase()}`}
        className={`${inputStyle} pl-10 pr-12`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-[#AD4719]"
      >
        {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
      </button>
    </div>
  </div>
);

// ================= MAIN COMPONENT =================

const FacultyProfile = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [form, setForm] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("Profile");

  const [profileImage, setProfileImage] = useState(null);
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  const [password, setPassword] = useState(initialPassword);

  const [visiblePasswords, setVisiblePasswords] = useState({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const fileInputRef = useRef(null);

  // ================= IMAGE CLEANUP =================

  useEffect(() => {
    return () => {
      if (profileImage) {
        URL.revokeObjectURL(profileImage);
      }
    };
  }, [profileImage]);

  // ================= PROFILE HANDLERS =================

  const startEditing = () => {
    setForm({ ...profile });
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setForm({ ...profile });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveProfile = (e) => {
    e.preventDefault();

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();
    const phone = form.phone.trim();
    const qualification = form.qualification.trim();
    const specialization = form.specialization.trim();
    const experience = Number(form.experience);

    if (fullName.length < 3 || fullName.length > 100) {
      toast.error("Full name must contain 3 to 100 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!qualification || !specialization) {
      toast.error("Please enter qualification and specialization.");
      return;
    }

    if (
      String(form.experience).trim() === "" ||
      !Number.isInteger(experience) ||
      experience < 0 ||
      experience > 60
    ) {
      toast.error("Experience must be between 0 and 60 years.");
      return;
    }

    if (form.bio.trim().length > 500) {
      toast.error("Biography cannot exceed 500 characters.");
      return;
    }

    const updatedProfile = {
      ...profile,
      fullName,
      email,
      phone,
      qualification,
      specialization,
      experience: String(experience),
      bio: form.bio.trim(),
    };

    setProfile(updatedProfile);
    setForm(updatedProfile);
    setIsEditing(false);

    toast.success("Faculty profile updated successfully.");
  };

  // ================= PROFILE IMAGE =================

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    e.target.value = "";

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Profile picture must be smaller than 2 MB.");
      return;
    }

    const imageURL = URL.createObjectURL(file);
    setProfileImage(imageURL);

    toast.success("Profile picture updated successfully.");
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    setShowRemoveModal(false);

    toast.success("Profile picture removed successfully.");
  };

  // ================= PASSWORD HANDLERS =================

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPassword((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const togglePassword = (name) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: password.newPassword.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password.newPassword),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password.newPassword),
    },
    {
      label: "One numeric digit",
      valid: /\d/.test(password.newPassword),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9\s]/.test(password.newPassword),
    },
  ];

  const strength = passwordRules.filter(
    (rule) => rule.valid
  ).length;

  const strengthLabel =
    strength === 5
      ? "Strong"
      : strength >= 3
        ? "Medium"
        : strength > 0
          ? "Weak"
          : "Not Entered";

  const strengthColor =
    strength === 5
      ? "bg-green-500"
      : strength >= 3
        ? "bg-amber-500"
        : "bg-red-500";

  const resetPasswordForm = () => {
    setPassword(initialPassword);

    setVisiblePasswords({
      currentPassword: false,
      newPassword: false,
      confirmPassword: false,
    });
  };

  const changePassword = (e) => {
    e.preventDefault();

    if (
      !password.currentPassword ||
      !password.newPassword ||
      !password.confirmPassword
    ) {
      toast.error("Please complete all password fields.");
      return;
    }

    if (!passwordRules.every((rule) => rule.valid)) {
      toast.error("New password does not meet all security requirements.");
      return;
    }

    if (password.currentPassword === password.newPassword) {
      toast.error("New password must differ from the current password.");
      return;
    }

    if (password.newPassword !== password.confirmPassword) {
      toast.error("New password and confirm password do not match.");
      return;
    }

    resetPasswordForm();

    toast.info(
      "Password validation successful. Actual password update requires backend integration."
    );
  };

  // ================= TAB NAVIGATION =================

  const changeTab = (tab) => {
    cancelEditing();
    resetPasswordForm();
    setActiveTab(tab);
  };

  const initials = profile.fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  const tabs = [
    { label: "Profile", icon: FiUser },
    { label: "Security", icon: FiShield },
    { label: "Account Information", icon: FiInfo },
  ];

  // ================= PAGE UI =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        <span>Faculty</span>
        <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">
          Manage Profile
        </span>
      </div>

      {/* ================= HEADER ================= */}

      <div className="mb-7">
        <h1 className="text-3xl font-bold tracking-tight text-gray-800">
          Manage Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your personal information, professional details and account security.
        </p>
      </div>

      {/* ================= PROFILE BANNER ================= */}

      <section className="mb-7 overflow-hidden rounded-2xl border border-gray-200 bg-white">

        <div className="relative h-32 overflow-hidden bg-gradient-to-r from-[#AD4719] via-[#8C3919] to-[#382219]">

          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="absolute right-32 top-8 h-48 w-48 rounded-full border-[25px] border-white/5" />

          <div className="absolute left-6 top-6">
            <p className="text-sm font-semibold tracking-widest text-white">
              CODEDEX
            </p>

            <p className="mt-2 text-xs text-white/70">
              Faculty Workspace
            </p>
          </div>
        </div>

        <div className="relative px-6 pb-6">

          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">

            <div className="flex flex-wrap items-end gap-5">

              <div className="relative">

                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border-[5px] border-white bg-[#FFF3EB] text-3xl font-bold text-[#AD4719] shadow-md">

                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Faculty profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}

                </div>

                <button
                  type="button"
                  title="Upload profile picture"
                  aria-label="Upload profile picture"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#AD4719] text-white shadow-md hover:bg-[#913A15]"
                >
                  <FiCamera size={17} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />

              </div>

              <div className="pb-1">

                <h2 className="text-2xl font-bold text-gray-800">
                  {profile.fullName}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {profile.designation}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {profile.facultyId} · {profile.department} Department
                </p>

              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">

              <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                <FiCheckCircle size={14} />
                Active Account
              </span>

              {profileImage && (
                <button
                  type="button"
                  onClick={() => setShowRemoveModal(true)}
                  className={`${secondaryButton} text-red-500`}
                >
                  <FiTrash2 size={15} />
                  Remove Photo
                </button>
              )}

            </div>

          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2 xl:grid-cols-4">

            {[
              { label: "Email Address", value: profile.email, icon: FiMail },
              { label: "Mobile Number", value: profile.phone, icon: FiPhone },
              { label: "Department", value: profile.department, icon: FiBookOpen },
              { label: "Experience", value: `${profile.experience} Years`, icon: FiBriefcase },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex min-w-0 items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                      {item.label}
                    </p>

                    <p
                      title={item.value}
                      className="mt-1 truncate text-sm font-semibold text-gray-800"
                    >
                      {item.value}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= PROFILE TABS ================= */}

      <div className="mb-7 flex gap-3 overflow-x-auto codedex-sidebar-scroll border-b border-gray-200">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => changeTab(tab.label)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold transition-all ${
                activeTab === tab.label
                  ? "border-[#AD4719] text-[#AD4719]"
                  : "border-transparent text-gray-500 hover:text-[#AD4719]"
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}

      </div>

      {/* ================= PROFILE TAB ================= */}

      {activeTab === "Profile" && (

        <form noValidate onSubmit={saveProfile} className="space-y-6">

          {/* ================= PERSONAL DETAILS ================= */}

          <section className={panelStyle}>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <FiUser className="text-[#AD4719]" />
                  Personal Information
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Update your basic contact and profile details.
                </p>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className={secondaryButton}
                >
                  <FiEdit2 size={16} className="text-[#AD4719]" />
                  Edit Profile
                </button>
              )}

            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <ProfileField
                label="Faculty ID"
                name="facultyId"
                value={profile.facultyId}
                disabled
                icon={FiUser}
              />

              <ProfileField
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                disabled={!isEditing}
                icon={FiUser}
              />

              <ProfileField
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                disabled={!isEditing}
                icon={FiMail}
              />

              <ProfileField
                label="Mobile Number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                disabled={!isEditing}
                icon={FiPhone}
              />

            </div>
          </section>

          {/* ================= PROFESSIONAL DETAILS ================= */}

          <section className={panelStyle}>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FiBriefcase className="text-[#AD4719]" />
              Professional Information
            </h2>

            <p className="mb-6 mt-1 text-xs text-gray-500">
              Manage your professional qualifications and academic details.
            </p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <ProfileField
                label="Department"
                name="department"
                value={profile.department}
                disabled
                icon={FiBookOpen}
              />

              <ProfileField
                label="Designation"
                name="designation"
                value={profile.designation}
                disabled
                icon={FiBriefcase}
              />

              <ProfileField
                label="Qualification"
                name="qualification"
                value={form.qualification}
                onChange={handleChange}
                disabled={!isEditing}
                icon={FiBookOpen}
              />

              <ProfileField
                label="Experience (Years)"
                name="experience"
                type="number"
                value={form.experience}
                onChange={handleChange}
                disabled={!isEditing}
                icon={FiCalendar}
              />

              <div className="md:col-span-2">
                <ProfileField
                  label="Specialization"
                  name="specialization"
                  value={form.specialization}
                  onChange={handleChange}
                  disabled={!isEditing}
                  icon={FiActivity}
                />
              </div>

              <div className="md:col-span-2">

                <label htmlFor="bio" className={labelStyle}>
                  About Me
                </label>

                <textarea
                  id="bio"
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={4}
                  maxLength={500}
                  className={`${inputStyle} resize-none`}
                />

                <p className="mt-2 text-right text-xs text-gray-400">
                  {form.bio.length}/500 characters
                </p>

              </div>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

              <FiInfo size={18} className="shrink-0 text-[#AD4719]" />

              <p className="text-xs leading-6 text-gray-600">
                Faculty ID, department and designation are managed by the administrator.
                Contact the administrator to update these fields.
              </p>

            </div>

            {isEditing && (
              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={cancelEditing}
                  className={secondaryButton}
                >
                  <FiX size={16} />
                  Cancel
                </button>

                <button type="submit" className={primaryButton}>
                  <FiSave size={17} />
                  Save Changes
                </button>

              </div>
            )}

          </section>
        </form>
      )}

      {/* ================= SECURITY TAB ================= */}

      {activeTab === "Security" && (

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          <section className={`${panelStyle} xl:col-span-2`}>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FiLock className="text-[#AD4719]" />
              Change Password
            </h2>

            <p className="mb-6 mt-1 text-xs text-gray-500">
              Use a strong password to protect your faculty account.
            </p>

            <form noValidate onSubmit={changePassword} className="space-y-5">

              {[
                ["currentPassword", "Current Password", "current-password"],
                ["newPassword", "New Password", "new-password"],
                ["confirmPassword", "Confirm Password", "new-password"],
              ].map(([name, label, autoComplete]) => (

                <PasswordField
                  key={name}
                  name={name}
                  label={label}
                  value={password[name]}
                  onChange={handlePasswordChange}
                  visible={visiblePasswords[name]}
                  onToggle={() => togglePassword(name)}
                  autoComplete={autoComplete}
                />

              ))}

              {/* ================= PASSWORD STRENGTH ================= */}

              <div>

                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-gray-500">
                    Password Strength
                  </span>

                  <span className="font-semibold text-gray-700">
                    {strengthLabel}
                  </span>
                </div>

                <div className="flex gap-2">

                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        strength >= level
                          ? strengthColor
                          : "bg-gray-100"
                      }`}
                    />
                  ))}

                </div>

              </div>

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={resetPasswordForm}
                  className={secondaryButton}
                >
                  Clear
                </button>

                <button type="submit" className={primaryButton}>
                  <FiShield size={17} />
                  Update Password
                </button>

              </div>

            </form>
          </section>

          {/* ================= PASSWORD REQUIREMENTS ================= */}

          <div className="space-y-5">

            <section className={panelStyle}>

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                <FiShield size={24} />
              </div>

              <h3 className="font-semibold text-gray-800">
                Password Requirements
              </h3>

              <div className="mt-5 space-y-4">

                {passwordRules.map((rule) => (
                  <div
                    key={rule.label}
                    className="flex items-center gap-3"
                  >

                    <FiCheckCircle
                      size={18}
                      className={rule.valid ? "text-green-600" : "text-gray-300"}
                    />

                    <span className={`text-xs ${
                      rule.valid ? "text-green-700" : "text-gray-500"
                    }`}>
                      {rule.label}
                    </span>

                  </div>
                ))}

              </div>
            </section>

            <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#AD4719]">
                <FiInfo size={18} />
                Security Notice
              </h3>

              <p className="mt-3 text-xs leading-6 text-gray-600">
                Never share your password. Use a unique password and
                avoid using personal information in your credentials.
              </p>

              <p className="mt-3 text-xs font-medium leading-6 text-[#AD4719]">
                Demo Mode: Password validation only. Actual password changes
                require a connected authentication backend.
              </p>

            </section>

          </div>
        </div>
      )}

      {/* ================= ACCOUNT INFORMATION TAB ================= */}

      {activeTab === "Account Information" && (

        <div className="space-y-6">

          <section className={panelStyle}>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FiInfo className="text-[#AD4719]" />
              Account Information
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              View your registered account information.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {[
                ["Faculty ID", profile.facultyId, FiUser],
                ["Account Role", profile.role, FiShield],
                ["Department", profile.department, FiBookOpen],
                ["Account Status", profile.status, FiCheckCircle],
                ["Account Created", profile.createdAt, FiCalendar],
                ["Last Login", profile.lastLogin, FiClock],
              ].map(([label, value, Icon]) => (

                <div
                  key={label}
                  className="flex items-center gap-4 rounded-xl border border-gray-200 p-5"
                >

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                    <Icon size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">{label}</p>

                    <p className={`mt-2 text-sm font-semibold ${
                      label === "Account Status"
                        ? "text-green-600"
                        : "text-gray-800"
                    }`}>
                      {value}
                    </p>
                  </div>

                </div>

              ))}

            </div>
          </section>

          {/* ================= FACULTY PERMISSIONS ================= */}

          <section className={panelStyle}>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FiShield className="text-[#AD4719]" />
              Faculty Permissions
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Available features for your faculty role.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">

              {[
                ["Question Management", "Generate, review and approve coding questions."],
                ["Test Case Management", "Configure coding question test cases."],
                ["Assessment Management", "Create, assign and schedule assessments."],
                ["Code Evaluation", "Review submissions and automatic evaluation."],
                ["AI Code Analysis", "Review AI feedback and coding recommendations."],
                ["Result Publication", "Verify and publish student assessment results."],
                ["Student Skill Analysis", "Identify weak topics and monitor student performance."],
                ["Skill Recovery", "Assign personalized recovery assessments."],
                ["Placement Benchmarks", "Manage role-based placement requirements."],
                ["Report Generation", "Generate and download academic reports."],
              ].map(([title, description]) => (

                <div
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 p-4"
                >

                  <FiCheckCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-green-600"
                  />

                  <div>
                    <h3 className="text-sm font-semibold text-gray-800">
                      {title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {description}
                    </p>
                  </div>

                </div>

              ))}

            </div>
          </section>

          {/* ================= ACCOUNT ACTIVITY ================= */}

          <section className={panelStyle}>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <FiActivity className="text-[#AD4719]" />
              Faculty Activity Summary
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Sample activity statistics for your faculty account.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">

              {[
                ["Assigned Students", 118, FiUsers],
                ["Created Assessments", 8, FiClipboard],
                ["Generated Questions", 45, FiBookOpen],
              ].map(([label, value, Icon]) => (

                <div key={label} className="rounded-xl border border-gray-200 p-5">

                  <div className="flex items-center justify-between gap-3">

                    <div>
                      <p className="text-xs text-gray-500">
                        {label}
                      </p>

                      <h3 className="mt-3 text-3xl font-bold text-[#AD4719]">
                        {value}
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">
                      <Icon size={22} />
                    </div>

                  </div>
                </div>

              ))}

            </div>
          </section>

        </div>
      )}

      {/* ================= REMOVE PHOTO CONFIRMATION ================= */}

      {showRemoveModal && (

        <div
          onClick={() => setShowRemoveModal(false)}
          className="
            fixed inset-0 z-[9999] flex items-center
            justify-center bg-black/20 backdrop-blur-[2px] p-4
          "
        >

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Remove profile picture"
            onClick={(e) => e.stopPropagation()}
            className="
              w-full max-w-[450px] max-h-[90vh]
              overflow-y-auto hide-scrollbar rounded-2xl
              border border-gray-200 bg-white shadow-xl
            "
          >

            <div className="flex items-center justify-between border-b border-gray-100 p-5">

              <h2 className="text-lg font-bold text-gray-800">
                Remove Profile Picture
              </h2>

              <button
                type="button"
                aria-label="Close popup"
                onClick={() => setShowRemoveModal(false)}
                className="cursor-pointer text-gray-400 hover:text-gray-800"
              >
                <FiX size={22} />
              </button>

            </div>

            <div className="p-6">

              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <FiTrash2 size={27} />
              </div>

              <p className="text-sm leading-6 text-gray-600">
                Are you sure you want to remove your profile picture?
                Your default profile initials will be displayed instead.
              </p>

              <div className="mt-6 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setShowRemoveModal(false)}
                  className={secondaryButton}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={removeProfileImage}
                  className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Remove
                </button>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default FacultyProfile;
