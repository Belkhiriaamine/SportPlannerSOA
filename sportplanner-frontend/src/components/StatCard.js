export default function StatCard({ label, value, suffix, accent }) {
  return (
    <div
      className={
        "relative overflow-hidden rounded-2xl p-4 md:p-5 shadow-xl bg-white/90 border border-white/60 backdrop-blur-sm " +
        (accent || "")
      }
    >
      <div className="text-xs uppercase tracking-wide text-gray-500">
        {label}
      </div>
      <div className="mt-2 text-2xl md:text-3xl font-extrabold text-gray-900">
        {value}
        {suffix && <span className="text-base font-semibold ml-1">{suffix}</span>}
      </div>
    </div>
  );
}
