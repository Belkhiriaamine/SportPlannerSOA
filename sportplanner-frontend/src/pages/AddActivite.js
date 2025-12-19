import { useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AddActivite() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    type: "running",
    date: "",
    dureeMinutes: "",
    ville: "",
    poids: "",
    atteinte: false,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    api.post("/activites", form).then(() => nav("/activites"));
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 md:py-8">
      <div className="bg-white/95 border border-white/70 rounded-2xl shadow-xl p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
          Nouvelle activité
        </h1>
        <p className="text-gray-500 text-sm mb-5">
          Enregistre une nouvelle séance pour suivre ta progression.
        </p>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Type d'activité
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.type}
              onChange={(e) => handleChange("type", e.target.value)}
            >
              <option value="running">Course</option>
              <option value="walking">Marche</option>
              <option value="cycling">Vélo</option>
              <option value="fitness">Fitness</option>
              <option value="swimming">Natation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Durée (minutes)
            </label>
            <input
              type="number"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.dureeMinutes}
              onChange={(e) => handleChange("dureeMinutes", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ville
            </label>
            <input
              type="text"
              placeholder="Ex : Tunis"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.ville}
              onChange={(e) => handleChange("ville", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Poids (kg)
            </label>
            <input
              type="number"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.poids}
              onChange={(e) => handleChange("poids", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Activité atteinte ?
            </label>
            <select
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-400 outline-none"
              value={form.atteinte}
              onChange={(e) =>
                handleChange("atteinte", e.target.value === "true")
              }
            >
              <option value="false">Non</option>
              <option value="true">Oui</option>
            </select>
          </div>

          <button className="w-full mt-4 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold py-2.5 rounded-xl shadow-lg hover:shadow-xl hover:brightness-110 transition">
            Enregistrer l’activité
          </button>
        </form>
      </div>
    </div>
  );
}
