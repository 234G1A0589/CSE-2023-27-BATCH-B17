import { useState } from "react";
import { FiArrowUpRight, FiCalendar, FiCheck, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";

const suggestions = {
  admin: "Review new student registrations",
  faculty: "Prepare test cases for the next assessment",
  student: "Practice three array problems in Java",
};

function dateKey() {
  const today = new Date();
  return [today.getFullYear(), today.getMonth() + 1, today.getDate()]
    .map(value => String(value).padStart(2, "0")).join("-");
}

export default function TaskList({ tasks, saveTasks, pages, role, go }) {
  const [draft, setDraft] = useState(null);
  const [remove, setRemove] = useState(null);
  const [filter, setFilter] = useState("Open");
  const count = tasks.filter(task => task.done).length;
  const today = dateKey();
  const visible = tasks.filter(task => filter === "All" || task.done === (filter === "Done"))
    .sort((a, b) => Number(a.done) - Number(b.done) || (a.due || "z").localeCompare(b.due || "z"));

  function submit(event) {
    event.preventDefault();
    const text = draft.text.trim();
    if (!text) return;
    if (draft.id) {
      saveTasks(tasks.map(item => item.id === draft.id ? { ...draft, text } : item));
    } else {
      saveTasks([{ ...draft, text, id: crypto.randomUUID() }, ...tasks]);
      setFilter("Open");
    }
    setDraft(null);
  }

  if (draft) return (
    <form onSubmit={submit} className="qt-edit">
      <h3>{draft.id ? "Edit task" : "New task"}</h3>
      <label>Task
        <input required maxLength={160} autoFocus value={draft.text} placeholder={suggestions[role]}
          onChange={e => setDraft({ ...draft, text: e.target.value })} />
      </label>
      <label>Due date <span>Optional</span>
        <input type="date" value={draft.due} onChange={e => setDraft({ ...draft, due: e.target.value })} />
      </label>
      <label>Link to a page <span>Optional</span>
        <select value={draft.path} onChange={e => setDraft({ ...draft, path: e.target.value })}>
          <option value="">No linked page</option>
          {pages.map(page => <option key={page.path} value={page.path}>{page.label}</option>)}
        </select>
      </label>
      <div className="qt-controls">
        <button className="qt-primary" type="submit" disabled={!draft.text.trim()}><FiCheck /> Save task</button>
        <button type="button" className="qt-secondary" onClick={() => setDraft(null)}>Cancel</button>
      </div>
    </form>
  );

  return (
    <div className="qt-panel">
      <div className="qt-tasks-header">
        <div>
          <h3>My tasks</h3>
          <p>{count} of {tasks.length} completed</p>
        </div>
        <button className="qt-primary" onClick={() => {
          setRemove(null);
          setDraft({ text: "", due: "", path: "", done: false });
        }}><FiPlus /> Add task</button>
      </div>
      <progress className="qt-progress" aria-label="Tasks completed" value={count} max={tasks.length || 1} />
      <div className="qt-presets" role="group" aria-label="Filter tasks">
        {["Open", "Done", "All"].map(label =>
          <button key={label} aria-pressed={filter === label} onClick={() => { setFilter(label); setRemove(null); }}>{label}</button>
        )}
      </div>
      <div className="qt-list codepulse-sidebar-scroll">
        {!visible.length && <div className="qt-empty">
          <FiCheck size={24} />
          <strong>{tasks.length ? filter === "Open" ? "All caught up" : "No completed tasks yet" : "What’s next?"}</strong>
          <p>{!tasks.length ? "Try a task like “" + suggestions[role] + "”." : "Use the filters above to view your other tasks."}</p>
        </div>}
        {visible.map(task => {
          const linked = pages.find(page => page.path === task.path);
          const overdue = !task.done && task.due && task.due < today;
          return (
            <div className="qt-task" key={task.id}>
              <input type="checkbox" aria-label={"Complete " + task.text} checked={task.done}
                onChange={() => { setRemove(null); saveTasks(tasks.map(t => t.id === task.id ? { ...t, done: !t.done } : t)); }} />
              <div className="qt-task-body">
                <strong className={task.done ? "line-through text-gray-500" : ""}>{task.text}</strong>
                <div>
                  {task.due && <span className={overdue ? "text-red-700" : ""}>
                    <FiCalendar />{overdue ? "Overdue · " : ""}
                    {task.due === today ? "Today" : new Date(task.due + "T12:00:00").toLocaleDateString("en-GB", {
                      day: "numeric", month: "short", year: "numeric",
                    })}
                  </span>}
                  {linked && <button onClick={() => go(linked.path)}>{linked.label} <FiArrowUpRight /></button>}
                </div>
                {remove === task.id && <div className="qt-confirm">
                  <span>Delete task?</span>
                  <button onClick={() => { saveTasks(tasks.filter(t => t.id !== task.id)); setRemove(null); }}>Delete</button>
                  <button onClick={() => setRemove(null)}>Cancel</button>
                </div>}
              </div>
              <button className="qt-action" onClick={() => { setRemove(null); setDraft(task); }} aria-label={"Edit " + task.text}><FiEdit2 /></button>
              <button className="qt-action" onClick={() => setRemove(task.id)} aria-label={"Delete " + task.text}><FiTrash2 /></button>
            </div>
          );
        })}
      </div>
      <p className="qt-note">Personal tasks stay in this browser. Only add non-sensitive details.</p>
    </div>
  );
}
