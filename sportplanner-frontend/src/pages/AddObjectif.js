import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../api/api";

export default function AddObjectif() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    type: "duree",
    valeurCible: "",
    dateDebut: "",
    dateFin: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    api.post("/objectifs", form).then(() => nav("/objectifs"));
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 md:py-8">
      <div className="bg-white/95 border border-white/70 rounded-2xl shadow-xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
          Nouvel objectif
        </h1>
        <p className="text-gray-500 text-sm mb-5">
          Définis un objectif clair pour rester motivé.
        </p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Type
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
              value={form.type}
              onChange={(e) => handleChange("type", e.target.value)}
            >
              <option value="duree">Durée (minutes)</option>
              <option value="calories">Calories brûlées</option>
              <option value="activites">Nombre d’activités</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Valeur cible
            </label>
            <input
              type="number"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
              value={form.valeurCible}
              onChange={(e) => handleChange("valeurCible", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Date de début
            </label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
              value={form.dateDebut}
              onChange={(e) => handleChange("dateDebut", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Date de fin
            </label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-purple-400 outline-none"
              value={form.dateFin}
              onChange={(e) => handleChange("dateFin", e.target.value)}
            />
          </div>

          <button className="w-full mt-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:brightness-110 transition">
            Enregistrer l’objectif
          </button>
        </form>
      </div>
    </div>
  );
}
