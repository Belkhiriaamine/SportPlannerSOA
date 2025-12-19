import {
  ClockIcon,
  FireIcon,
  MapPinIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";

export default function ActivityCard({ act, onClick, onDelete, onToggleAtteinte }) {
  const isAtteinte = act.atteinte;

  return (
    <div
      onClick={onClick}
      className="group bg-white/90 border border-white/70 rounded-2xl p-4 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition cursor-pointer relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none bg-gradient-to-br from-purple-500/10 via-pink-400/10 to-orange-300/10 transition" />

      <div className="relative flex justify-between items-start gap-2">
        <div>
          <h2 className="text-lg font-bold capitalize text-gray-900">
            {act.type}
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">{act.date}</p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={
              "px-2 py-1 rounded-full text-xs font-semibold " +
              (isAtteinte
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600")
            }
          >
            {isAtteinte ? "Atteinte" : "Non atteinte"}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="text-red-500 hover:text-red-700 text-lg leading-none"
            title="Supprimer"
          >
            ×
          </button>
        </div>
      </div>

      <div className="relative mt-4 space-y-1.5 text-sm">
        <div className="flex items-center gap-2">
          <ClockIcon className="w-5 h-5 text-purple-500" />
          <span className="text-gray-800">{act.dureeMinutes} min</span>
        </div>
        <div className="flex items-center gap-2">
          <FireIcon className="w-5 h-5 text-orange-500" />
          <span className="text-gray-800">
            {Math.round(act.caloriesBrulees)} kcal
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPinIcon className="w-5 h-5 text-pink-500" />
          <span className="text-gray-800">{act.ville}</span>
        </div>
      </div>

      <div className="relative mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-medium">
          {isAtteinte ? (
            <CheckCircleIcon className="w-4 h-4 text-green-600" />
          ) : (
            <XCircleIcon className="w-4 h-4 text-red-500" />
          )}
          <span className={isAtteinte ? "text-green-700" : "text-red-600"}>
            {isAtteinte
              ? "Comptabilisée dans les calories"
              : "Non comptabilisée"}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleAtteinte();
          }}
          className={
            "text-xs px-3 py-1 rounded-full font-semibold shadow-sm transition " +
            (isAtteinte
              ? "bg-red-500 text-white hover:bg-red-600"
              : "bg-green-500 text-white hover:bg-green-600")
          }
        >
          {isAtteinte ? "Marquer non atteinte" : "Marquer atteinte"}
        </button>
      </div>
    </div>
  );
}
