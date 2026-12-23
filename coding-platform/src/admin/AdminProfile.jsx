import { useEffect, useRef, useState } from "react";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiShield,
  FiCalendar,
  FiClock,
  FiCamera,
  FiEdit2,
  FiSave,
  FiX,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiChevronRight,
  FiTrash2,
  FiInfo,
  FiKey,
  FiActivity,
} from "react-icons/fi";

// ================= DUMMY ADMIN PROFILE =================

const initialProfile = {
  adminId: "ADM001",
  fullName: "Administrator",
  email: "admin@codedex.com",
  phone: "9876543210",
  role: "Administrator",
  status: "Active",
  profileImage: "",
  createdAt: "01/11/2026",
  lastLogin: "01/12/2026 09:30 AM",
};

// ================= INITIAL PASSWORD FORM =================

const initialPasswordForm = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

// ================= COMMON STYLES =================

const inputStyle = `
  w-full rounded-lg border border-gray-200
  bg-white px-4 py-3 text-sm text-gray-800
  placeholder:text-gray-400 outline-none
  focus:border-[#AD4719]
  focus:ring-2 focus:ring-[#AD4719]/10
  disabled:bg-gray-50 disabled:text-gray-500
  disabled:cursor-not-allowed
  transition-all duration-200
`;

const labelStyle = `
  mb-2 block text-sm font-medium text-gray-700
`;

const primaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg bg-[#AD4719] px-5 py-3
  text-sm font-semibold text-white
  transition-all hover:bg-[#913A15]
`;

const secondaryButton = `
  flex cursor-pointer items-center justify-center gap-2
  rounded-lg border border-gray-200 bg-white
  px-5 py-3 text-sm font-medium text-gray-600
  transition-all hover:bg-gray-50
`;

// ================= PASSWORD REQUIREMENTS =================

const passwordRequirements = [
  {
    label: "At least 8 characters",
    validate: (password) => password.length >= 8,
  },
  {
    label: "At least one uppercase letter",
    validate: (password) => /[A-Z]/.test(password),
  },
  {
    label: "At least one lowercase letter",
    validate: (password) => /[a-z]/.test(password),
  },
  {
    label: "At least one number",
    validate: (password) => /[0-9]/.test(password),
  },
  {
    label: "At least one special character",
    validate: (password) => /[^A-Za-z0-9\s]/.test(password),
  },
];

// ================= MAIN COMPONENT =================

const AdminProfile = () => {

  // ================= PROFILE STATES =================

  const [profile, setProfile] =
    useState(initialProfile);

  const [formData, setFormData] =
    useState(initialProfile);

  const [isEditing, setIsEditing] =
    useState(false);

  const [activeTab, setActiveTab] =
    useState("profile");

  const fileInputRef = useRef(null);

  // ================= PASSWORD STATES =================

  const [passwordForm, setPasswordForm] =
    useState(initialPasswordForm);

  const [showPasswords, setShowPasswords] =
    useState({
      currentPassword: false,
      newPassword: false,
      confirmPassword: false,
    });

  // ================= CLEANUP =================

  useEffect(() => {
    return () => {
      if (profile.profileImage.startsWith("blob:")) {
        URL.revokeObjectURL(profile.profileImage);
      }
    };
  }, [profile.profileImage]);

  // ================= PROFILE INITIALS =================

  const getInitials = (name) => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase();
  };

  // ================= START EDITING =================

  const handleEdit = () => {
    setFormData({ ...profile });
    setIsEditing(true);
  };

  // ================= HANDLE PROFILE INPUT =================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,

      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));
  };

  // ================= CANCEL EDIT =================

  const handleCancel = () => {

    setFormData({ ...profile });

    setIsEditing(false);

    toast.info("Profile changes cancelled.");
  };

  // ================= UPDATE PROFILE =================

  const handleSaveProfile = (e) => {

    e.preventDefault();

    const fullName = formData.fullName.trim();

    const email = formData.email
      .trim()
      .toLowerCase();

    const phone = formData.phone.trim();

    // Required field validation

    if (!fullName || !email || !phone) {
      toast.error("Please fill all required fields.");
      return;
    }

    // Full name validation

    if (fullName.length < 3) {
      toast.warning(
        "Full name must contain at least 3 characters."
      );
      return;
    }

    // Email validation

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Mobile number validation

    if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    const updatedProfile = {
      ...profile,
      fullName,
      email,
      phone,
    };

    setProfile(updatedProfile);

    setFormData(updatedProfile);

    setIsEditing(false);

    toast.success("Profile updated successfully in demo.");
  };

  // ================= PROFILE IMAGE UPLOAD =================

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

      toast.error(
        "Only JPG, PNG and WEBP images are allowed."
      );

      return;
    }

    if (file.size > 2 * 1024 * 1024) {

      toast.warning(
        "Profile image must be smaller than 2 MB."
      );

      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setProfile((prev) => ({
      ...prev,
      profileImage: imageUrl,
    }));

    setFormData((prev) => ({
      ...prev,
      profileImage: imageUrl,
    }));

    toast.success("Profile picture updated in demo.");
  };

  // ================= REMOVE PROFILE IMAGE =================

  const handleRemoveImage = () => {

    if (!profile.profileImage) {
      toast.info("No profile picture available.");
      return;
    }

    setProfile((prev) => ({
      ...prev,
      profileImage: "",
    }));

    setFormData((prev) => ({
      ...prev,
      profileImage: "",
    }));

    toast.success("Profile picture removed.");
  };

  // ================= PASSWORD INPUT =================

  const handlePasswordChange = (e) => {

    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= PASSWORD VISIBILITY =================

  const togglePassword = (field) => {

    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // ================= PASSWORD STRENGTH =================

  const passwordStrength = passwordRequirements.filter(
    (item) =>
      item.validate(passwordForm.newPassword)
  ).length;

  const getStrengthLabel = () => {

    if (!passwordForm.newPassword) {
      return "Not Entered";
    }

    if (passwordStrength <= 2) {
      return "Weak";
    }

    if (passwordStrength <= 4) {
      return "Medium";
    }

    return "Strong";
  };

  const getStrengthColor = () => {

    if (passwordStrength <= 2) {
      return "bg-red-500";
    }

    if (passwordStrength <= 4) {
      return "bg-amber-500";
    }

    return "bg-green-500";
  };

  // ================= RESET PASSWORD FORM =================

  const resetPasswordForm = () => {

    setPasswordForm({ ...initialPasswordForm });

    setShowPasswords({
      currentPassword: false,
      newPassword: false,
      confirmPassword: false,
    });
  };

  // ================= CHANGE PASSWORD =================

  const handleChangePassword = (e) => {

    e.preventDefault();

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordForm;

    // Required field validation

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      toast.error("Please fill all password fields.");
      return;
    }

    // Password strength validation

    const isStrongPassword =
      passwordRequirements.every(
        (item) => item.validate(newPassword)
      );

    if (!isStrongPassword) {

      toast.warning(
        "New password must meet all password requirements."
      );

      return;
    }

    // Check same password

    if (currentPassword === newPassword) {

      toast.warning(
        "New password must differ from the current password."
      );

      return;
    }

    // Confirm password validation

    if (newPassword !== confirmPassword) {

      toast.error("New password and confirm password do not match.");

      return;
    }

    /*
      BACKEND INTEGRATION:

      1. Send the password change request securely.
      2. Verify the current password on the server.
      3. Hash and save the new password on the server.
      4. Display success only after server confirmation.

      Currently this is a frontend demonstration.
    */

    resetPasswordForm();

    toast.info(
      "Validation successful. Password change requires backend integration."
    );
  };

  // ================= TAB SWITCHING =================

  const handleTabChange = (tab) => {

    setActiveTab(tab);

    if (tab !== "profile") {
      setFormData({ ...profile });
      setIsEditing(false);
    }

    if (tab !== "security") {
      resetPasswordForm();
    }
  };

  // ================= ACCOUNT INFORMATION =================

  const accountInformation = [
    {
      label: "Administrator ID",
      value: profile.adminId,
      icon: FiUser,
    },
    {
      label: "Account Role",
      value: profile.role,
      icon: FiShield,
    },
    {
      label: "Account Status",
      value: profile.status,
      icon: FiCheckCircle,
    },
    {
      label: "Account Created",
      value: profile.createdAt,
      icon: FiCalendar,
    },
    {
      label: "Last Login",
      value: profile.lastLogin,
      icon: FiClock,
    },
  ];

  // ================= RENDER COMPONENT =================

  return (
    <div className="min-h-full w-full bg-white text-[#252525]">

      {/* ================= TOAST CONTAINER ================= */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 10000 }}
      />

      {/* ================= BREADCRUMB ================= */}

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">

        <span>Admin</span>

        <FiChevronRight size={13} />

        <span className="font-medium text-[#AD4719]">
          Manage Profile
        </span>

      </div>

      {/* ================= PAGE HEADER ================= */}

      <div className="mb-7">

        <h1 className="text-3xl font-bold tracking-tight text-gray-800">
          Manage Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your personal information, account details
          and security settings.
        </p>

      </div>

      {/* ================= PROFILE BANNER ================= */}

      <section className="mb-7 overflow-hidden rounded-2xl border border-gray-200 bg-white">

        {/* Banner Background */}

        <div
          className="
            relative h-36 overflow-hidden
            bg-gradient-to-r from-[#AD4719]
            via-[#913A15] to-[#33170D]
          "
        >

          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="absolute right-20 top-0 h-48 w-48 rounded-full border border-white/10" />

          <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-white/5" />

          <div className="absolute right-6 top-6 flex items-center gap-2 text-sm font-semibold text-white/90">

            <FiShield size={19} />

            CODEDEX Administrator

          </div>

        </div>

        {/* Profile Information */}

        <div className="relative px-6 pb-6">

          <div className="flex flex-wrap items-end justify-between gap-5">

            <div className="flex flex-wrap items-end gap-5">

              {/* Profile Image */}

              <div className="relative -mt-12">

                <div
                  className="
                    flex h-28 w-28 items-center
                    justify-center overflow-hidden rounded-full
                    border-[5px] border-white
                    bg-[#FFF3EB] text-3xl font-bold
                    text-[#AD4719] shadow-sm
                  "
                >

                  {profile.profileImage ? (

                    <img
                      src={profile.profileImage}
                      alt="Admin profile"
                      className="h-full w-full object-cover"
                    />

                  ) : (

                    getInitials(profile.fullName)

                  )}

                </div>

                {/* Upload Image Button */}

                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  title="Upload profile picture"
                  aria-label="Upload profile picture"
                  className="
                    absolute bottom-0 right-0
                    flex h-9 w-9 cursor-pointer
                    items-center justify-center
                    rounded-full border-[3px] border-white
                    bg-[#AD4719] text-white
                    hover:bg-[#913A15]
                  "
                >

                  <FiCamera size={16} />

                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />

              </div>

              {/* Admin Name */}

              <div className="pt-4">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {profile.fullName}
                  </h2>

                  <span
                    className="
                      flex items-center gap-1.5
                      rounded-full bg-green-50
                      px-3 py-1.5 text-xs
                      font-medium text-green-700
                    "
                  >

                    <span className="h-2 w-2 rounded-full bg-green-500" />

                    {profile.status}

                  </span>

                </div>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">

                  <FiMail size={15} />

                  {profile.email}

                </p>

                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#AD4719]">

                  <FiShield size={15} />

                  {profile.role}

                </p>

              </div>

            </div>

            {/* Profile Actions */}

            <div className="flex flex-wrap gap-3">

              {profile.profileImage && (

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className={secondaryButton}
                >

                  <FiTrash2 size={16} />

                  Remove Photo

                </button>

              )}

              <button
                type="button"
                onClick={() => {
                  handleTabChange("profile");
                  handleEdit();
                }}
                className={primaryButton}
              >

                <FiEdit2 size={16} />

                Edit Profile

              </button>

            </div>

          </div>

          <p className="mt-4 text-[11px] text-gray-400">
            Supported image formats: JPG, PNG and WEBP.
            Maximum file size: 2 MB.
          </p>

        </div>

      </section>

      {/* ================= PROFILE TABS ================= */}

      <div className="mb-7 flex flex-wrap gap-3 border-b border-gray-100 pb-4">

        {[
          {
            id: "profile",
            label: "Personal Information",
            icon: FiUser,
          },
          {
            id: "security",
            label: "Account Security",
            icon: FiLock,
          },
          {
            id: "account",
            label: "Account Information",
            icon: FiInfo,
          },
        ].map((item) => {

          const Icon = item.icon;

          return (

            <button
              key={item.id}
              type="button"
              onClick={() =>
                handleTabChange(item.id)
              }
              className={`
                flex cursor-pointer items-center gap-2
                rounded-lg border px-5 py-3
                text-sm font-medium transition-all

                ${
                  activeTab === item.id
                    ? "border-[#EACDBB] bg-[#FFF3EB] text-[#AD4719]"
                    : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                }
              `}
            >

              <Icon size={17} />

              {item.label}

            </button>

          );
        })}

      </div>

      {/* ================= PERSONAL INFORMATION TAB ================= */}

      {activeTab === "profile" && (

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">

          {/* ================= PERSONAL DETAILS ================= */}

          <section className="rounded-xl border border-gray-200 bg-white">

            {/* Section Header */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">

              <div>

                <h2 className="text-lg font-semibold text-gray-800">
                  Personal Information
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  View and update your personal details.
                </p>

              </div>

              {!isEditing && (

                <button
                  type="button"
                  onClick={handleEdit}
                  className={secondaryButton}
                >

                  <FiEdit2 size={15} />

                  Edit Details

                </button>

              )}

            </div>

            {/* Profile Form */}

            <form
              onSubmit={handleSaveProfile}
              noValidate
              className="space-y-6 p-6"
            >

              {/* Administrator ID */}

              <div>

                <label
                  htmlFor="adminId"
                  className={labelStyle}
                >
                  Administrator ID
                </label>

                <div className="relative">

                  <FiShield
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="adminId"
                    type="text"
                    value={profile.adminId}
                    disabled
                    className={`${inputStyle} pl-10`}
                  />

                </div>

                <p className="mt-2 text-[11px] text-gray-400">
                  Administrator ID cannot be modified.
                </p>

              </div>

              {/* Full Name */}

              <div>

                <label
                  htmlFor="fullName"
                  className={labelStyle}
                >

                  Full Name

                  <span className="ml-1 text-red-500">*</span>

                </label>

                <div className="relative">

                  <FiUser
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter full name"
                    className={`${inputStyle} pl-10`}
                  />

                </div>

              </div>

              {/* Email Address */}

              <div>

                <label
                  htmlFor="email"
                  className={labelStyle}
                >

                  Email Address

                  <span className="ml-1 text-red-500">*</span>

                </label>

                <div className="relative">

                  <FiMail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter email address"
                    className={`${inputStyle} pl-10`}
                  />

                </div>

              </div>

              {/* Mobile Number */}

              <div>

                <label
                  htmlFor="phone"
                  className={labelStyle}
                >

                  Mobile Number

                  <span className="ml-1 text-red-500">*</span>

                </label>

                <div className="relative">

                  <FiPhone
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="Enter mobile number"
                    className={`${inputStyle} pl-10`}
                  />

                </div>

              </div>

              {/* Role */}

              <div>

                <label
                  htmlFor="accountRole"
                  className={labelStyle}
                >
                  Account Role
                </label>

                <div className="relative">

                  <FiShield
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="accountRole"
                    type="text"
                    value={profile.role}
                    disabled
                    className={`${inputStyle} pl-10`}
                  />

                </div>

              </div>

              {/* ================= FORM BUTTONS ================= */}

              {isEditing && (

                <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                  <button
                    type="button"
                    onClick={handleCancel}
                    className={secondaryButton}
                  >

                    <FiX size={17} />

                    Cancel

                  </button>

                  <button
                    type="submit"
                    className={primaryButton}
                  >

                    <FiSave size={17} />

                    Save Changes

                  </button>

                </div>

              )}

            </form>

          </section>

          {/* ================= RIGHT SIDE CONTENT ================= */}

          <div className="space-y-6">

            {/* Account Summary */}

            <section className="rounded-xl border border-gray-200 bg-white p-5">

              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                  <FiShield size={23} />

                </div>

                <div>

                  <h3 className="text-sm font-semibold text-gray-800">
                    Account Summary
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Administrator account details
                  </p>

                </div>

              </div>

              <div className="space-y-5">

                {accountInformation.map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.label}
                      className="flex items-start gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                    >

                      <Icon
                        size={17}
                        className="mt-1 shrink-0 text-[#AD4719]"
                      />

                      <div>

                        <p className="text-xs text-gray-500">
                          {item.label}
                        </p>

                        <p className="mt-1 text-sm font-semibold text-gray-800">
                          {item.value}
                        </p>

                      </div>

                    </div>

                  );
                })}

              </div>

            </section>

            {/* Security Shortcut */}

            <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                <FiLock size={23} />

              </div>

              <h3 className="mt-4 text-base font-semibold text-[#AD4719]">
                Account Security
              </h3>

              <p className="mt-2 text-xs leading-6 text-gray-600">
                Keep your account secure by using a strong
                and unique password.
              </p>

              <button
                type="button"
                onClick={() =>
                  handleTabChange("security")
                }
                className={`${primaryButton} mt-4 w-full`}
              >

                <FiKey size={16} />

                Change Password

              </button>

            </section>

          </div>

        </div>

      )}

      {/* ================= ACCOUNT SECURITY TAB ================= */}

      {activeTab === "security" && (

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[2fr_1fr]">

          {/* ================= CHANGE PASSWORD FORM ================= */}

          <section className="rounded-xl border border-gray-200 bg-white">

            <div className="border-b border-gray-100 p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                  <FiLock size={22} />

                </div>

                <div>

                  <h2 className="text-lg font-semibold text-gray-800">
                    Change Password
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Update your account password securely.
                  </p>

                </div>

              </div>

            </div>

            <form
              onSubmit={handleChangePassword}
              noValidate
              className="space-y-6 p-6"
            >

              {/* ================= PASSWORD INPUTS ================= */}

              {[
                {
                  name: "currentPassword",
                  label: "Current Password",
                  placeholder: "Enter current password",
                  autoComplete: "current-password",
                },
                {
                  name: "newPassword",
                  label: "New Password",
                  placeholder: "Enter new password",
                  autoComplete: "new-password",
                },
                {
                  name: "confirmPassword",
                  label: "Confirm New Password",
                  placeholder: "Re-enter new password",
                  autoComplete: "new-password",
                },
              ].map((field) => (

                <div key={field.name}>

                  <label
                    htmlFor={field.name}
                    className={labelStyle}
                  >

                    {field.label}

                    <span className="ml-1 text-red-500">*</span>

                  </label>

                  <div className="relative">

                    <FiLock
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      id={field.name}
                      type={
                        showPasswords[field.name]
                          ? "text"
                          : "password"
                      }
                      name={field.name}
                      value={passwordForm[field.name]}
                      onChange={handlePasswordChange}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      className={`${inputStyle} pl-10 pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        togglePassword(field.name)
                      }
                      aria-label={
                        showPasswords[field.name]
                          ? "Hide password"
                          : "Show password"
                      }
                      className="
                        absolute right-4 top-1/2
                        -translate-y-1/2 cursor-pointer
                        text-gray-400 hover:text-[#AD4719]
                      "
                    >

                      {showPasswords[field.name]
                        ? <FiEyeOff size={18} />
                        : <FiEye size={18} />}

                    </button>

                  </div>

                  {/* Password Strength Indicator */}

                  {field.name === "newPassword" &&
                    passwordForm.newPassword && (

                    <div className="mt-4">

                      <div className="mb-2 flex items-center justify-between">

                        <span className="text-xs text-gray-500">
                          Password Strength
                        </span>

                        <span
                          className={`
                            text-xs font-semibold

                            ${
                              passwordStrength <= 2
                                ? "text-red-500"
                                : passwordStrength <= 4
                                ? "text-amber-600"
                                : "text-green-600"
                            }
                          `}
                        >

                          {getStrengthLabel()}

                        </span>

                      </div>

                      <div className="flex gap-2">

                        {Array.from(
                          { length: 5 },
                          (_, index) => (

                            <div
                              key={index}
                              className={`
                                h-1.5 flex-1 rounded-full
                                transition-colors

                                ${
                                  index < passwordStrength
                                    ? getStrengthColor()
                                    : "bg-gray-100"
                                }
                              `}
                            />

                          )
                        )}

                      </div>

                    </div>

                  )}

                  {/* Password Match Indicator */}

                  {field.name === "confirmPassword" &&
                    passwordForm.confirmPassword && (

                    <p
                      className={`
                        mt-2 flex items-center gap-2
                        text-xs font-medium

                        ${
                          passwordForm.newPassword ===
                          passwordForm.confirmPassword
                            ? "text-green-600"
                            : "text-red-500"
                        }
                      `}
                    >

                      {passwordForm.newPassword ===
                      passwordForm.confirmPassword ? (

                        <>
                          <FiCheckCircle size={14} />

                          Passwords match
                        </>

                      ) : (

                        <>
                          <FiX size={14} />

                          Passwords do not match
                        </>

                      )}

                    </p>

                  )}

                </div>

              ))}

              {/* ================= SECURITY INFORMATION ================= */}

              <div className="flex items-start gap-3 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">

                <FiInfo
                  size={20}
                  className="mt-0.5 shrink-0 text-[#AD4719]"
                />

                <p className="text-xs leading-6 text-gray-600">
                  This frontend validates password requirements.
                  Actual password changes require secure server-side
                  authentication and verification.
                </p>

              </div>

              {/* Form Buttons */}

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">

                <button
                  type="button"
                  onClick={() => {
                    resetPasswordForm();
                    toast.info("Password form cleared.");
                  }}
                  className={secondaryButton}
                >

                  Clear

                </button>

                <button
                  type="submit"
                  className={primaryButton}
                >

                  <FiKey size={17} />

                  Change Password

                </button>

              </div>

            </form>

          </section>

          {/* ================= PASSWORD REQUIREMENTS ================= */}

          <div className="space-y-6">

            <section className="rounded-xl border border-gray-200 bg-white p-5">

              <h3 className="text-base font-semibold text-gray-800">
                Password Requirements
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                Your new password must satisfy the following
                security requirements.
              </p>

              <div className="mt-5 space-y-4">

                {passwordRequirements.map((item) => {

                  const isValid = item.validate(
                    passwordForm.newPassword
                  );

                  return (

                    <div
                      key={item.label}
                      className="flex items-center gap-3"
                    >

                      <div
                        className={`
                          flex h-7 w-7 shrink-0
                          items-center justify-center
                          rounded-full

                          ${
                            isValid
                              ? "bg-green-50 text-green-600"
                              : "bg-gray-100 text-gray-400"
                          }
                        `}
                      >

                        {isValid
                          ? <FiCheckCircle size={17} />
                          : <FiX size={15} />}

                      </div>

                      <span
                        className={`
                          text-xs font-medium

                          ${
                            isValid
                              ? "text-green-700"
                              : "text-gray-500"
                          }
                        `}
                      >

                        {item.label}

                      </span>

                    </div>

                  );
                })}

              </div>

            </section>

            {/* Security Tips */}

            <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                <FiShield size={23} />

              </div>

              <h3 className="mt-4 text-base font-semibold text-[#AD4719]">
                Security Tips
              </h3>

              <div className="mt-4 space-y-3">

                {[
                  "Never share your administrator password.",
                  "Use a unique password for your account.",
                  "Avoid using personal information in passwords.",
                  "Always log out from shared computers.",
                  "Report suspicious account activities.",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs leading-6 text-gray-600"
                  >

                    <FiCheckCircle
                      size={15}
                      className="mt-1 shrink-0 text-[#AD4719]"
                    />

                    {item}

                  </div>

                ))}

              </div>

            </section>

          </div>

        </div>

      )}

      {/* ================= ACCOUNT INFORMATION TAB ================= */}

      {activeTab === "account" && (

        <div className="space-y-6">

          {/* Account Statistics */}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {[
              {
                label: "Account Role",
                value: profile.role,
                icon: FiShield,
                color: "text-[#AD4719]",
                background: "bg-[#FFF3EB]",
              },
              {
                label: "Account Status",
                value: profile.status,
                icon: FiCheckCircle,
                color: "text-green-600",
                background: "bg-green-50",
              },
              {
                label: "Administrator ID",
                value: profile.adminId,
                icon: FiUser,
                color: "text-blue-600",
                background: "bg-blue-50",
              },
            ].map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.label}
                  className="rounded-xl border border-gray-200 bg-white p-5"
                >

                  <div className="flex items-center justify-between gap-3">

                    <div>

                      <p className="text-xs text-gray-500">
                        {item.label}
                      </p>

                      <h3 className="mt-3 text-xl font-bold text-gray-800">
                        {item.value}
                      </h3>

                    </div>

                    <div
                      className={`
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-xl
                        ${item.color}
                        ${item.background}
                      `}
                    >

                      <Icon size={24} />

                    </div>

                  </div>

                </div>

              );
            })}

          </div>

          {/* Account Details */}

          <section className="rounded-xl border border-gray-200 bg-white">

            <div className="border-b border-gray-100 p-6">

              <h2 className="text-lg font-semibold text-gray-800">
                Account Details
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Registered administrator account information.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">

              {[
                ...accountInformation,
                {
                  label: "Registered Email",
                  value: profile.email,
                  icon: FiMail,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.label}
                    className="rounded-xl border border-gray-200 p-5"
                  >

                    <Icon
                      size={21}
                      className="mb-4 text-[#AD4719]"
                    />

                    <p className="text-xs text-gray-500">
                      {item.label}
                    </p>

                    <p className="mt-2 break-all text-sm font-semibold text-gray-800">
                      {item.value}
                    </p>

                  </div>

                );
              })}

            </div>

          </section>

          {/* Administrator Permissions */}

          <section className="rounded-xl border border-gray-200 bg-white p-6">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                <FiShield size={23} />

              </div>

              <div>

                <h2 className="text-lg font-semibold text-gray-800">
                  Administrator Permissions
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Functionalities assigned to the Admin role.
                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {[
                "Access Admin Dashboard",
                "Manage Departments",
                "Manage Years and Sections",
                "Manage Faculty",
                "Manage and Approve Students",
                "Manage Programming Languages",
                "Manage Programming Topics",
                "View Assessments",
                "View Student Submissions",
                "View Skill Analysis",
                "View Placement Readiness",
                "View Reports",
                "View Audit Logs",
                "Manage Own Profile",
              ].map((permission) => (

                <div
                  key={permission}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 p-4"
                >

                  <FiCheckCircle
                    size={17}
                    className="shrink-0 text-green-600"
                  />

                  <span className="text-xs font-medium text-gray-700">
                    {permission}
                  </span>

                </div>

              ))}

            </div>

          </section>

          {/* Account Activity */}

          <section className="rounded-xl border border-gray-200 bg-white p-6">

            <div className="mb-5 flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EB] text-[#AD4719]">

                <FiActivity size={23} />

              </div>

              <div>

                <h2 className="text-base font-semibold text-gray-800">
                  Recent Account Activity
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Sample administrator account activities.
                </p>

              </div>

            </div>

            <div className="space-y-4">

              {[
                {
                  title: "Successful Login",
                  description: "Administrator logged into CODEDEX.",
                  date: "01/12/2026 - 09:30 AM",
                  icon: FiCheckCircle,
                },
                {
                  title: "Profile Information Reviewed",
                  description: "Administrator account information accessed.",
                  date: "28/11/2026 - 11:20 AM",
                  icon: FiUser,
                },
                {
                  title: "Account Created",
                  description: "Administrator account configured.",
                  date: "01/11/2026 - 10:00 AM",
                  icon: FiShield,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="
                      flex flex-wrap items-center
                      justify-between gap-4 rounded-xl
                      border border-gray-200 p-4
                    "
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#AD4719]">

                        <Icon size={19} />

                      </div>

                      <div>

                        <h4 className="text-sm font-semibold text-gray-800">
                          {item.title}
                        </h4>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.description}
                        </p>

                      </div>

                    </div>

                    <span className="text-xs text-gray-500">
                      {item.date}
                    </span>

                  </div>

                );
              })}

            </div>

          </section>

        </div>

      )}

    </div>
  );
};

export default AdminProfile;