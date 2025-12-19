import { api } from "../api/api";
import { TrashIcon } from "@heroicons/react/24/outline";

export default function ObjectiveCard({ obj, onDelete }) {
  const ratio =
    obj.valeurCible > 0 ? Math.min(1, obj.progression / obj.valeurCible) : 0;

  const handleDelete = async () => {
    if (window.confirm("Voulez-vous vraiment supprimer cet objectif ?")) {
      await api.delete(`/objectifs/${obj.id}`);
      if (onDelete) onDelete(obj.id);
    }
  };

  return (
    <div className="bg-white/90 border border-white/70 rounded-2xl p-5 shadow-lg relative">

      {/* Bouton supprimer */}
      <button
        onClick={handleDelete}
        className="absolute top-3 right-3 text-red-500 hover:text-red-700"
      >
        <TrashIcon className="w-5 h-5" />
      </button>

      <div className="flex justify-between items-center pr-8">
        <h3 className="font-semibold text-gray-900 capitalize text-lg">
          Objectif {obj.type}
        </h3>
        <span
          className={
            "px-2 py-1 rounded-full text-xs font-semibold " +
            (obj.atteint
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700")
          }
        >
          {obj.atteint ? "Atteint" : "En cours"}
        </span>
      </div>

      <p className="mt-1 text-xs text-gray-500">
        Du {obj.dateDebut} au {obj.dateFin}
      </p>

      <div className="mt-4 text-sm">
        <p>
          Progression :{" "}
          <span className="font-semibold">{obj.progression.toFixed(1)}</span> /{" "}
          <span className="font-semibold">{obj.valeurCible}</span>
        </p>

        <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 transition-all"
            style={{ width: `${ratio * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
