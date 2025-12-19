import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link, useNavigate } from "react-router-dom";
import ActivityCard from "../components/ActivityCard";

export default function ActivitesList() {
  const [activites, setActivites] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    api.get("/activites").then((res) => setActivites(res.data));
  }, []);

  const deleteAct = (id) => {
    api.delete(`/activites/${id}`).then(() => {
      setActivites(activites.filter((a) => a.id !== id));
    });
  };

  const toggleAtteinte = (id) => {
    api.put(`/activites/${id}/toggle-atteinte`).then((res) => {
      setActivites(activites.map((a) => (a.id === id ? res.data : a)));
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white drop-shadow-sm">
            Activités sportives
          </h1>
          <p className="text-white/90 text-sm mt-1">
            Gère toutes tes activités enregistrées.
          </p>
        </div>

        <Link
          to="/activites/add"
          className="bg-white/90 text-purple-700 font-semibold px-4 py-2 rounded-full shadow hover:bg-white"
        >
          + Ajouter une activité
        </Link>
      </div>

      {activites.length === 0 ? (
        <p className="text-white/90">
          Aucune activité. Commence par en ajouter une 💪
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activites.map((a) => (
            <ActivityCard
              key={a.id}
              act={a}
              onClick={() => nav(`/activites/${a.id}`)}
              onDelete={() => deleteAct(a.id)}
              onToggleAtteinte={() => toggleAtteinte(a.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
