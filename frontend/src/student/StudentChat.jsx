import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiBookOpen, FiChevronRight, FiMessageSquare, FiSend } from "react-icons/fi";
import { api } from "../api";

export default function StudentChat() {
  const { state } = useLocation();
  const topic = state?.topic;
  const [message, setMessage] = useState(topic ? "Explain " + topic + " with a short example." : "");
  const [exchange, setExchange] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const pending = useRef(null);

  useEffect(() => () => pending.current?.abort(), []);

  async function ask(event) {
    event.preventDefault();
    const question = message.trim();
    if (!question || pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setError("");
    setBusy(true);
    try {
      const data = await api("chatbot/", {
        method: "POST", body: { message: question }, signal: controller.signal, timeout: 30000,
      });
      setExchange({ question, reply: data.reply });
      setMessage("");
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err.status === 503
          ? "The AI tutor is unavailable. You can still work through the practice questions."
          : err.message);
      }
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl text-gray-800">
      <div className="mb-5 flex items-center gap-2 text-xs text-gray-500">
        Student <FiChevronRight /> <span className="font-semibold text-[#AD4719]">AI Chatbot</span>
      </div>
      <h1 className="text-3xl font-bold tracking-tight">AI Chatbot</h1>
      <p className="mt-2 text-sm text-gray-500">Ask a programming question or get a hint for a practice problem.</p>
      <section className="my-7 rounded-2xl border border-[#F0DFD3] bg-gradient-to-br from-[#FFF3EB] to-white p-5 sm:p-8">
        <h2 className="flex items-center gap-3 text-lg font-semibold text-[#753111]">
          <FiMessageSquare /> {topic || "What would you like to learn?"}
        </h2>
        <div className="my-5 flex flex-wrap gap-2">
          {["How does binary search work?", "Show a Java loop example.", "Explain Python lists."].map(prompt =>
            <button key={prompt} disabled={busy} onClick={() => setMessage(prompt)}
              className="rounded-xl border border-[#EACDBB] bg-white px-3 py-2 text-left text-xs text-[#913A15] hover:bg-[#FFF8F3]">
              {prompt}
            </button>
          )}
        </div>
        <form onSubmit={ask}>
          <label htmlFor="question" className="text-sm font-semibold">Your question</label>
          <textarea id="question" className="my-2 w-full rounded-xl border border-gray-200 bg-white p-4 text-sm focus:outline-[#AD4719]"
            placeholder="Type your question…" value={message} onChange={event => setMessage(event.target.value)}
            maxLength={1500} rows={4} disabled={busy} required />
          <p className="text-xs leading-5 text-gray-600">
            Each question is sent separately to the configured AI provider. Leave out private code and personal details.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={busy || !message.trim()}
              className="flex items-center gap-2 rounded-lg bg-[#AD4719] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
              <FiSend /> {busy ? "Asking…" : "Ask tutor"}
            </button>
            <Link to="/student/practice-questions" className="flex items-center gap-2 text-sm font-semibold">
              <FiBookOpen /> Practice Questions
            </Link>
          </div>
        </form>
        {error && <p role="alert" className="mt-4 text-sm text-[#913A15]">{error}</p>}
      </section>
      {exchange && <section aria-live="polite" className="rounded-2xl border border-gray-200 p-6 [overflow-wrap:anywhere]">
        <h2 className="font-bold">{exchange.question}</h2>
        <p className="mt-4 whitespace-pre-wrap text-sm leading-7">{exchange.reply}</p>
      </section>}
    </div>
  );
}
