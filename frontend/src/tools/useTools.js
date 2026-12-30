import { useEffect, useState } from "react";

const durations = [15, 25, 45];

function freshTimer(minutes = 25) {
  return { minutes, seconds: minutes * 60, until: null };
}

function initialData(key) {
  const defaults = { pins: [], tasks: [], timer: freshTimer() };
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (!saved) return defaults;
    const { pins, tasks, timer } = saved;
    if (Array.isArray(pins)) defaults.pins = pins.filter(p => typeof p === "string");
    if (Array.isArray(tasks)) defaults.tasks = tasks.filter(t =>
      t && typeof t.id === "string" && typeof t.text === "string" &&
      typeof t.due === "string" && typeof t.done === "boolean"
    );
    if (timer && durations.includes(timer.minutes) && Number.isFinite(timer.seconds) &&
        (timer.until === null || Number.isFinite(timer.until))) defaults.timer = timer;
  } catch { /* Storage can be unavailable in private sessions. */ }
  return defaults;
}

function secondsLeft(timer, now) {
  return timer.until === null ? timer.seconds : Math.max(0, Math.ceil((timer.until - now) / 1000));
}

export default function useTools(key) {
  const [data, setData] = useState(() => initialData(key));
  const [localOnly, setLocalOnly] = useState(false);
  const [now, setNow] = useState(Date.now);
  const { pins, tasks, timer } = data;
  const seconds = secondsLeft(timer, now);
  const running = timer.until !== null && seconds > 0;
  const time = [Math.floor(seconds / 60), seconds % 60].map(x => String(x).padStart(2, "0")).join(":");

  // Store the deadline instead of writing a new countdown value every second.
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [running]);

  function update(changes) {
    const next = { ...data, ...changes };
    setData(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setLocalOnly(false);
    } catch {
      setLocalOnly(true);
    }
  }

  function toggleTimer() {
    const timestamp = Date.now();
    setNow(timestamp);
    const remaining = secondsLeft(timer, timestamp);
    if (timer.until && remaining) {
      update({ timer: { ...timer, until: null, seconds: remaining } });
    } else {
      const duration = remaining || timer.minutes * 60;
      update({ timer: { ...timer, seconds: duration, until: timestamp + duration * 1000 } });
    }
  }

  return {
    pins, tasks, localOnly,
    togglePin: path => update({ pins: pins.includes(path) ? pins.filter(p => p !== path) : [path, ...pins] }),
    saveTasks: next => update({ tasks: next }),
    focus: {
      time, seconds, running, minutes: timer.minutes, durations, toggleTimer,
      reset: (minutes = timer.minutes) => update({ timer: freshTimer(minutes) }),
    },
  };
}
