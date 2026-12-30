import { useEffect, useState } from "react";
import { FiCheck, FiClock, FiRefreshCw, FiSearch, FiUsers } from "react-icons/fi";
import { api } from "../api";

const button = "flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold hover:bg-gray-50 disabled:opacity-50";

export default function StudentAccounts() {
  const [students, setStudents] = useState([]);
  const [sections, setSections] = useState([]);
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState(null);
  const [section, setSection] = useState("");
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [pendingOnly, setPendingOnly] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all(["users/", "sections/", "departments/"].map(path => api(path, { signal })))
      .then(([users, groups, departments]) => {
        if (signal.aborted) return;
        const codes = new Map(departments.map(dept => [dept.id, dept.code]));
        setStudents(users.filter(u => u.role === "student").sort((a, b) => b.id - a.id));
        setSections(groups.map(group => ({
          id: group.id,
          label: [codes.get(group.department), "Year " + group.year, "Section " + group.name].join(" · "),
        })));
      })
      .catch(err => { if (!signal.aborted) setError(err.message); })
      .finally(() => { if (!signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [revision]);

  function refresh() {
    setSelected(null);
    setLoading(true);
    setMessage("");
    setError("");
    setRevision(n => n + 1);
  }

  async function approve(event) {
    event.preventDefault();
    if (!section || !selected || saving) return;
    setSaving(true);
    setError("");
    try {
      const account = await api("users/" + selected.id + "/approval/", {
        method: "POST", body: { approval: "approved", section: Number(section) },
      });
      setStudents(rows => rows.map(student => student.id === account.id ? account : student));
      setMessage(account.roll_number + " approved. This student can now log in.");
      setSelected(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const pending = students.filter(s => s.approval === "pending").length;
  const filtered = students.filter(s => (!pendingOnly || s.approval === "pending") &&
    [s.full_name, s.email, s.roll_number].join(" ").toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <section aria-label="Student accounts" className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-0 grow items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 focus-within:border-[#AD4719]">
          <FiSearch className="shrink-0 text-gray-500" />
          <input className="min-w-0 grow text-sm outline-none" type="search" aria-label="Find an account"
            placeholder="Search name, email or roll number" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
        <button className={button + (pendingOnly ? " bg-[#FFF3EB] text-[#AD4719]" : "")}
          aria-pressed={pendingOnly} onClick={() => setPendingOnly(!pendingOnly)}>
          <FiClock /> Pending Approvals ({pending})
        </button>
        <button className={button} onClick={refresh} disabled={loading || saving}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {selected && <form onSubmit={approve} className="mt-5 rounded-xl border border-[#F0DFD3] bg-[#FFF8F3] p-5">
        <h2 className="font-semibold">Approve {selected.roll_number}</h2>
        <p className="mt-1 break-all text-sm text-gray-600">Confirm the section for {selected.email} to enable student login.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select required aria-label="Academic section" className="min-w-0 rounded-lg border border-gray-200 bg-white p-3 text-sm"
            value={section} disabled={saving} onChange={event => setSection(event.target.value)}>
            <option value="">Choose a section</option>
            {sections.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
          </select>
          <button className="flex items-center gap-2 rounded-lg bg-[#AD4719] px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
            type="submit" disabled={!section || saving}><FiCheck /> {saving ? "Approving…" : "Confirm approval"}</button>
          <button type="button" className={button} disabled={saving} onClick={() => setSelected(null)}>Cancel</button>
        </div>
        {!sections.length && <p className="mt-3 text-sm">No academic sections are available yet.</p>}
      </form>}

      {error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
      {message && <p role="status" className="mt-4 text-sm font-medium text-green-700">{message}</p>}
      <div className="mt-5 overflow-hidden rounded-xl border border-gray-200">
        <h2 className="flex items-center gap-2 bg-gray-50 px-5 py-4 font-semibold"><FiUsers /> Registered students</h2>
        {loading ? <p className="p-5 text-sm">Loading registrations…</p> :
          filtered.map(student => (
            <div key={student.id} className="flex flex-wrap items-center gap-4 border-t border-gray-100 p-5">
              <div className="min-w-0 flex-1 basis-52">
                <p className="break-all text-sm font-semibold">{student.roll_number} {student.first_name && " · " + student.full_name}</p>
                <p className="mt-1 break-all text-xs text-gray-600">{student.email}</p>
              </div>
              <span className="text-xs text-gray-600">{sections.find(group => group.id === student.section)?.label}</span>
              <span className={"rounded-full px-3 py-1.5 text-xs font-semibold capitalize " +
                (student.is_active ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-800")}>
                {student.approval === "approved" && !student.is_active ? "Inactive" : student.approval}
              </span>
              {student.approval === "pending" &&
                <button className={button + " text-[#AD4719]"} disabled={saving}
                  onClick={() => { setSection(""); setSelected(student); setMessage(""); setError(""); }}>
                  Review
                </button>}
            </div>
          ))}
        {!loading && !error && !filtered.length && <p className="p-5 text-sm text-gray-500">No matching registrations.</p>}
      </div>
    </section>
  );
}
