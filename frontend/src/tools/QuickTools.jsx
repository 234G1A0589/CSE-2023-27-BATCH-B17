import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiCommand, FiCheckSquare, FiClock, FiSearch, FiUser, FiX } from "react-icons/fi";
import { createPortal } from "react-dom";
import useTools from "./useTools";
import PageFinder from "./PageFinder";
import TaskList from "./TaskList";
import FocusTimer from "./FocusTimer";
import "./quickTools.css";

const tabs = [
  { label: "Pages", icon: FiSearch },
  { label: "Tasks", icon: FiCheckSquare },
  { label: "Focus", icon: FiClock },
];

export default function QuickTools({ role, userId, menu, collapsed, onNavigate }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const dialog = useRef(null);
  const openedOn = useRef(null);
  const [tab, setTab] = useState(null);
  const tools = useTools("codepulse:tools:v1:" + role + ":" + userId);
  const { focus, tasks, pins, togglePin, saveTasks, localOnly } = tools;
  const pending = tasks.filter(task => !task.done).length;
  const active = focus.seconds !== focus.minutes * 60 || focus.running;
  const pages = menu.flatMap(group => group.items.map(item => ({ ...item, section: group.title })));
  pages.push({ label: "Manage Profile", section: "Account", path: "/" + role + "/profile", icon: FiUser });
  const restricted = role === "student" && ["/student/attend-assessment", "/student/skill-recovery"].includes(pathname);

  function openTools(section) {
    openedOn.current = window.location.pathname;
    setTab(section);
    dialog.current.showModal();
  }

  useEffect(() => {
    function shortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k" ||
          event.repeat || event.altKey || event.shiftKey || restricted || document.fullscreenElement) return;
      event.preventDefault();
      if (dialog.current.open) dialog.current.close();
      else openTools("Pages");
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [restricted]);

  useLayoutEffect(() => {
    // A slow route can finish rendering after the panel has already reopened.
    if (openedOn.current !== pathname) dialog.current?.close();
  }, [pathname]);

  function go(path) {
    if (!pages.some(page => page.path === path)) return;
    dialog.current.close();
    onNavigate();
    navigate(path);
  }

  if (restricted) return null;
  return (
    <>
      <div className="qt-launcher">
        <button className={"qt-trigger" + (collapsed ? " qt-small" : "")}
          type="button" title="Quick Tools (Ctrl+K)" aria-label="Quick Tools" aria-haspopup="dialog"
          aria-keyshortcuts="Control+k Meta+k"
          onClick={() => openTools(active ? "Focus" : "Pages")}>
          <FiCommand size={17} />
          {!collapsed && <><span>Quick Tools</span>
            {active ? <b>{focus.seconds ? focus.time : "Done"}</b> : <kbd>Ctrl K</kbd>}
          </>}
        </button>
      </div>
      {createPortal(
        <dialog ref={dialog} className="qt-dialog" aria-labelledby="qt-heading"
          onClose={event => { if (!event.currentTarget.open) setTab(null); }}
          onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
          <div className="qt-body">
            <header className="qt-header">
              <span className="qt-logo"><FiCommand size={19} /></span>
              <div>
                <h2 id="qt-heading">Quick Tools</h2>
                <p>{role} portal</p>
              </div>
              <button aria-label="Close Quick Tools" className="qt-action" onClick={() => dialog.current.close()}><FiX size={21} /></button>
            </header>
            <div className="qt-tabs" role="group" aria-label="Choose a tool">
              {tabs.map(({ label, icon: Icon }) =>
                <button key={label} aria-pressed={tab === label} onClick={() => setTab(label)}>
                  <Icon size={16} />{label}
                  {label === "Tasks" && pending > 0 && <span>{pending}</span>}
                </button>
              )}
            </div>
            {tab === "Pages" && <PageFinder pages={pages} pins={pins} togglePin={togglePin} go={go} />}
            {tab === "Tasks" && <TaskList tasks={tasks} saveTasks={saveTasks} pages={pages} role={role} go={go} />}
            {tab === "Focus" && <FocusTimer focus={focus} />}
            {localOnly && <p role="alert" className="qt-warning">Storage is unavailable. Changes will be lost when you leave.</p>}
          </div>
        </dialog>, document.body
      )}
    </>
  );
}
