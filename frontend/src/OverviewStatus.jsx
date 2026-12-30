export default function OverviewStatus({ dashboard }) {
  const { loading, error, refresh, sample, setSample } = dashboard;
  return (
    <div className="ml-auto flex flex-wrap items-center gap-2">
      {!sample && (error ? (
        <p role="alert" className="text-red-800">
          Couldn’t update your overview. <button className="font-semibold underline" onClick={refresh}>Retry</button>
        </p>
      ) : (
        <span role="status" className="inline-flex items-center gap-1.5 text-gray-600">
          <span className={"h-1.5 w-1.5 rounded-full " + (loading ? "bg-amber-500" : "bg-emerald-600")} />
          {loading ? "Updating…" : "Live"}
        </span>
      ))}
      <div className="flex rounded-xl bg-gray-100 p-1" role="group" aria-label="Dashboard view">
        {[true, false].map(view => (
          <button key={String(view)} type="button" aria-pressed={sample === view}
            onClick={() => setSample(view)}
            className={"rounded-lg px-3 py-1.5 font-semibold " +
              (sample === view ? "bg-white text-[#AD4719] shadow-sm" : "text-gray-600")}>
            {view ? "Sample data" : "My account"}
          </button>
        ))}
      </div>
    </div>
  );
}
