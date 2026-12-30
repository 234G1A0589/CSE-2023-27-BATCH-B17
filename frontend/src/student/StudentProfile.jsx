import { useOutletContext } from "react-router-dom";

import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FiUser, FiMail, FiPhone, FiCamera, FiEdit2,
  FiSave, FiX, FiLock, FiEye, FiEyeOff,
  FiShield, FiBookOpen, FiCheckCircle,
  FiChevronRight, FiInfo, FiTrash2,
} from "react-icons/fi";

// ================= DUMMY STUDENT PROFILE =================

const sampleProfile = {
  fullName: "Sneha Reddy",
  rollNumber: "26CSE002",
  email: "sneha@example.com",
  phone: "9876543210",
  department: "Computer Science and Engineering",
  year: "1",
  section: "B",
  academicYear: "2026-2027",
  status: "Active",
  approvalStatus: "Approved",
  role: "Student",
  registeredAt: "12/11/2026",
  lastLogin: "01/12/2026 09:30 AM",
  bio: "Interested in programming, problem solving and software development.",
};

const emptyPassword = {
  current: "", newPassword: "", confirm: "",
};

const panel = "rounded-xl border border-gray-200 bg-white p-6";
const inputStyle = "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#AD4719] disabled:bg-gray-50 disabled:text-gray-500";
const primary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white hover:bg-[#913A15]";
const secondary = "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-[#FFF3EB] hover:text-[#AD4719]";

const Field = ({ label, value, onChange, disabled, type = "text" }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-gray-700">{label}</span>
    <input type={type} value={value} onChange={onChange}
      disabled={disabled} className={inputStyle} />
  </label>
);

export default function StudentProfile() {
  const user = useOutletContext();
  const initialProfile = {
    ...sampleProfile,
    lastLogin: user.signed_in_at ? new Date(user.signed_in_at).toLocaleString("en-IN") : "—",
    fullName: user.full_name,
    email: user.email,
    rollNumber: user.roll_number,
    department: user.department_name || "Unassigned",
    year: user.year || "—",
    section: user.section_name || "—",
    registeredAt: new Date(user.date_joined).toLocaleDateString("en-GB"),
  };
  const [profile, setProfile] = useState(initialProfile);
  const [form, setForm] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState("Profile");
  const [image, setImage] = useState(null);
  const [removeModal, setRemoveModal] = useState(false);
  const [password, setPassword] = useState(emptyPassword);
  const [visible, setVisible] = useState({});
  const fileRef = useRef(null);

  const initials = profile.fullName.trim().split(/\s+/)
    .slice(0, 2).map(word => word[0].toUpperCase()).join("");

  const updateField = (key, value) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const cancelEdit = () => {
    setForm({ ...profile });
    setEditing(false);
  };

  // ================= UPDATE PROFILE =================

  const saveProfile = e => {
    e.preventDefault();

    if (form.fullName.trim().length < 3)
      return toast.error("Enter a valid full name.");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return toast.error("Enter a valid email address.");

    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      return toast.error("Enter a valid 10-digit mobile number.");

    const updated = {
      ...profile,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      bio: form.bio.trim(),
    };

    setProfile(updated);
    setForm(updated);
    setEditing(false);
    toast.success("Profile updated in demo mode.");
  };

  // ================= PROFILE PICTURE =================

  const uploadImage = e => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      return toast.error("Only JPG, PNG and WEBP images are allowed.");

    if (file.size > 2 * 1024 * 1024)
      return toast.error("Image size must not exceed 2 MB.");

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
      toast.success("Profile picture updated.");
    };
    reader.onerror = () => toast.error("Unable to read the image.");
    reader.readAsDataURL(file);
  };

  // ================= PASSWORD VALIDATION =================

  const rules = [
    ["At least 8 characters", password.newPassword.length >= 8],
    ["One uppercase letter", /[A-Z]/.test(password.newPassword)],
    ["One lowercase letter", /[a-z]/.test(password.newPassword)],
    ["One numeric digit", /\d/.test(password.newPassword)],
    ["One special character", /[^A-Za-z0-9\s]/.test(password.newPassword)],
  ];

  const strength = rules.filter(([, valid]) => valid).length;

  const resetPassword = () => {
    setPassword(emptyPassword);
    setVisible({});
  };

  const changePassword = e => {
    e.preventDefault();

    if (!password.current || !password.newPassword || !password.confirm)
      return toast.error("Please complete all password fields.");

    if (!rules.every(([, valid]) => valid))
      return toast.error("Password does not meet security requirements.");

    if (password.current === password.newPassword)
      return toast.error("New password must differ from current password.");

    if (password.newPassword !== password.confirm)
      return toast.error("Passwords do not match.");

    resetPassword();
    toast.info("Validation successful. Actual password update requires backend integration.");
  };

  return (
    <div className="min-h-full bg-white text-gray-800">
      <ToastContainer position="top-right" autoClose={3000}
        newestOnTop theme="light" style={{ zIndex: 10000 }} />

      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight size={13} />
        <span className="font-medium text-[#AD4719]">Manage Profile</span>
      </div>

      <h1 className="text-3xl font-bold">Manage Profile</h1>
      <p className="mb-7 mt-2 text-sm text-gray-500">
        Manage your personal information, academic details and account security.
      </p>

      {/* ================= PROFILE BANNER ================= */}

      <section className="mb-7 overflow-hidden rounded-2xl border border-gray-200">
        <div className="relative h-32 overflow-hidden bg-gradient-to-r from-[#AD4719] via-[#913A15] to-[#382219] p-6 text-white">
          <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <h2 className="font-bold tracking-widest">CodePulse SRIT</h2>
          <p className="mt-2 text-xs text-white/70">Student Workspace</p>
        </div>

        <div className="relative px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-5">
              <div className="relative">
                <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border-[5px] border-white bg-[#FFF3EB] text-3xl font-bold text-[#AD4719] shadow-md">
                  {image ? (
                    <img src={image} alt="Student profile" className="h-full w-full object-cover" />
                  ) : initials}
                </div>

                <button onClick={() => fileRef.current?.click()}
                  aria-label="Upload profile picture"
                  className="absolute -bottom-2 -right-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#AD4719] text-white">
                  <FiCamera size={17} />
                </button>

                <input ref={fileRef} type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={uploadImage} className="hidden" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">{profile.fullName}</h2>
                <p className="mt-1 text-sm text-gray-500">{profile.rollNumber}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {user.department_code || "Unassigned"} · Year {profile.year} · Section {profile.section}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                <FiCheckCircle /> Active Account
              </span>
              {image && (
                <button onClick={() => setRemoveModal(true)} className={secondary}>
                  <FiTrash2 className="text-red-500" /> Remove Photo
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 md:grid-cols-3">
            {[
              ["Email Address", profile.email, FiMail],
              ["Mobile Number", profile.phone, FiPhone],
              ["Roll Number", profile.rollNumber, FiUser],
            ].map(([label, value, Icon]) => (
              <div key={label} className="flex min-w-0 items-center gap-3">
                <div className="rounded-lg bg-[#FFF3EB] p-3 text-[#AD4719]"><Icon size={19} /></div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className="mt-1 truncate text-sm font-semibold">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROFILE TABS ================= */}

      <div className="mb-7 flex gap-3 overflow-x-auto border-b border-gray-200 hide-scrollbar">
        {[
          ["Profile", FiUser],
          ["Security", FiShield],
          ["Account Information", FiInfo],
        ].map(([item, Icon]) => (
          <button key={item} onClick={() => {
            cancelEdit(); resetPassword(); setTab(item);
          }} className={`flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold ${
            tab === item ? "border-[#AD4719] text-[#AD4719]" : "border-transparent text-gray-500"
          }`}>
            <Icon size={18} /> {item}
          </button>
        ))}
      </div>

      {/* ================= PERSONAL INFORMATION ================= */}

      {tab === "Profile" && (
        <form noValidate onSubmit={saveProfile} className="space-y-6">
          <section className={panel}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-semibold">
                  <FiUser className="text-[#AD4719]" /> Personal Information
                </h2>
                <p className="mt-1 text-xs text-gray-500">Update your contact details.</p>
              </div>

              {!editing && (
                <button type="button" onClick={() => setEditing(true)} className={secondary}>
                  <FiEdit2 className="text-[#AD4719]" /> Edit Profile
                </button>
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Roll Number" value={profile.rollNumber} disabled />
              {[
                ["Full Name", "fullName", "text"],
                ["Email Address", "email", "email"],
                ["Mobile Number", "phone", "tel"],
              ].map(([label, key, type]) => (
                <Field key={key} label={label} type={type}
                  value={form[key]} disabled={!editing}
                  onChange={e => updateField(key, e.target.value)} />
              ))}

              <label className="md:col-span-2">
                <span className="mb-2 block text-sm font-medium">About Me</span>
                <textarea value={form.bio} disabled={!editing}
                  maxLength={500} rows={4}
                  onChange={e => updateField("bio", e.target.value)}
                  className={`${inputStyle} resize-none`} />
                <p className="mt-2 text-right text-xs text-gray-400">{form.bio.length}/500</p>
              </label>
            </div>

            {editing && (
              <div className="mt-5 flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button type="button" onClick={cancelEdit} className={secondary}>
                  <FiX /> Cancel
                </button>
                <button type="submit" className={primary}>
                  <FiSave /> Save Changes
                </button>
              </div>
            )}
          </section>

          {/* ACADEMIC INFORMATION */}

          <section className={panel}>
            <h2 className="mb-6 flex items-center gap-2 font-semibold">
              <FiBookOpen className="text-[#AD4719]" /> Academic Information
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              {[
                ["Department", profile.department],
                ["Year", `Year ${profile.year}`],
                ["Section", profile.section],
                ["Academic Year", profile.academicYear],
              ].map(([label, value]) => (
                <Field key={label} label={label} value={value} disabled />
              ))}
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#EACDBB] bg-[#FFF8F3] p-4">
              <FiInfo size={19} className="shrink-0 text-[#AD4719]" />
              <p className="text-xs leading-6 text-gray-600">
                Roll number, department, year and section are managed by the administrator.
                Contact the administrator for academic information changes.
              </p>
            </div>
          </section>
        </form>
      )}

      {/* ================= SECURITY TAB ================= */}

      {tab === "Security" && (
        <div className="grid gap-6 xl:grid-cols-3">
          <section className={`${panel} xl:col-span-2`}>
            <h2 className="flex items-center gap-2 font-semibold">
              <FiLock className="text-[#AD4719]" /> Change Password
            </h2>
            <p className="mb-6 mt-2 text-xs text-gray-500">Manage your account password securely.</p>

            <form noValidate onSubmit={changePassword} className="space-y-5">
              {[
                ["Current Password", "current"],
                ["New Password", "newPassword"],
                ["Confirm Password", "confirm"],
              ].map(([label, key]) => (
                <label key={key} className="block">
                  <span className="mb-2 block text-sm font-medium">{label}</span>
                  <div className="relative">
                    <input type={visible[key] ? "text" : "password"}
                      value={password[key]}
                      autoComplete={key === "current" ? "current-password" : "new-password"}
                      placeholder={`Enter ${label.toLowerCase()}`}
                      onChange={e => setPassword(prev => ({ ...prev, [key]: e.target.value }))}
                      className={`${inputStyle} pr-12`} />

                    <button type="button" aria-label={`Toggle ${label} visibility`}
                      onClick={() => setVisible(prev => ({ ...prev, [key]: !prev[key] }))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400">
                      {visible[key] ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                    </button>
                  </div>
                </label>
              ))}

              <div>
                <div className="mb-2 flex justify-between text-xs text-gray-500">
                  <span>Password Strength</span>
                  <span>{strength === 5 ? "Strong" : strength >= 3 ? "Medium" : "Weak"}</span>
                </div>

                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(level => (
                    <div key={level} className={`h-2 flex-1 rounded-full ${
                      strength >= level
                        ? strength === 5 ? "bg-green-500" : strength >= 3 ? "bg-amber-500" : "bg-red-500"
                        : "bg-gray-100"
                    }`} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
                <button type="button" onClick={resetPassword} className={secondary}>Clear</button>
                <button type="submit" className={primary}><FiShield /> Update Password</button>
              </div>
            </form>
          </section>

          <div className="space-y-5">
            <section className={panel}>
              <FiShield size={30} className="mb-4 text-[#AD4719]" />
              <h3 className="font-semibold">Password Requirements</h3>
              <div className="mt-5 space-y-4">
                {rules.map(([label, valid]) => (
                  <div key={label} className="flex items-center gap-3 text-xs">
                    <FiCheckCircle size={18} className={valid ? "text-green-600" : "text-gray-300"} />
                    <span className={valid ? "text-green-700" : "text-gray-500"}>{label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#EACDBB] bg-[#FFF8F3] p-5">
              <h3 className="font-semibold text-[#AD4719]">Security Notice</h3>
              <p className="mt-3 text-xs leading-6 text-gray-600">
                Never share your password. Use unique credentials.
                Demo mode performs password validation only.
              </p>
            </section>
          </div>
        </div>
      )}

      {/* ================= ACCOUNT INFORMATION ================= */}

      {tab === "Account Information" && (
        <div className="space-y-6">
          <section className={panel}>
            <h2 className="mb-5 flex items-center gap-2 font-semibold">
              <FiInfo className="text-[#AD4719]" /> Account Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {[
                ["Roll Number", profile.rollNumber],
                ["Account Role", profile.role],
                ["Account Status", profile.status],
                ["Approval Status", profile.approvalStatus],
                ["Registration Date", profile.registeredAt],
                ["Last Login", profile.lastLogin],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-gray-200 p-5">
                  <p className="text-xs text-gray-500">{label}</p>
                  <h3 className={`mt-3 text-sm font-semibold ${
                    ["Active", "Approved"].includes(value) ? "text-green-600" : "text-gray-800"
                  }`}>{value}</h3>
                </div>
              ))}
            </div>
          </section>

          <section className={panel}>
            <h2 className="mb-5 font-semibold">Student Access Permissions</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                "View Assigned Assessments",
                "Attend Coding Assessments",
                "View Published Results",
                "Review AI Feedback",
                "View Coding Skill Analysis",
                "Identify Skill Gaps",
                "Practice Coding Questions",
                "Follow Learning Roadmap",
                "Attend Skill Recovery Assessments",
                "View Error Patterns",
                "View Placement Readiness",
                "View Role-Based Benchmarks",
                "Track Performance History",
                "Manage Personal Profile",
              ].map(item => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-gray-200 p-4">
                  <FiCheckCircle className="shrink-0 text-green-600" size={18} />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ================= REMOVE PHOTO MODAL ================= */}

      {removeModal && (
        <div onClick={() => setRemoveModal(false)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-[2px] p-4">

          <div role="dialog" aria-modal="true" aria-label="Remove profile picture"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-[450px] max-h-[90vh] overflow-y-auto hide-scrollbar rounded-2xl border border-gray-200 bg-white shadow-xl p-6">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Remove Profile Picture</h2>
              <button onClick={() => setRemoveModal(false)}
                aria-label="Close popup" className="cursor-pointer text-gray-400">
                <FiX size={23} />
              </button>
            </div>

            <p className="my-5 text-sm leading-6 text-gray-600">
              Are you sure you want to remove your profile picture?
              Your default initials will be displayed instead.
            </p>

            <div className="flex justify-end gap-3">
              <button onClick={() => setRemoveModal(false)} className={secondary}>Cancel</button>
              <button onClick={() => {
                setImage(null);
                setRemoveModal(false);
                toast.success("Profile picture removed.");
              }} className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white">
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
