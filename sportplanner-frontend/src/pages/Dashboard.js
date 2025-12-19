import { useEffect, useState } from "react";
import { api } from "../api/api";
import StatCard from "../components/StatCard";
import ActivityCard from "../components/ActivityCard";
import ObjectiveCard from "../components/ObjectiveCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [activites, setActivites] = useState([]);
  const [objectifs, setObjectifs] = useState([]);
  const nav = useNavigate();

  // 🔄 Fonction générale de rafraîchissement
  const loadAll = () => {
    api.get("/stats/global").then((res) => setStats(res.data));
    api.get("/activites").then((res) => setActivites(res.data));
    api.get("/objectifs").then((res) => setObjectifs(res.data));
  };

  useEffect(() => {
    loadAll();
  }, []);

  // ✔ Rafraîchit activités + objectifs + stats après toggle
  const toggleAtteinte = (id) => {
    api.put(`/activites/${id}/toggle-atteinte`).then(() => {
      loadAll(); // 🔥 recharge tout le dashboard
    });
  };

  // ✔ Rafraîchit tout après suppression
  const deleteAct = (id) => {
    api.delete(`/activites/${id}`).then(() => {
      loadAll();
    });
  };

  const latestActivities = activites.slice(-3).reverse();
  const latestObjectifs = objectifs.slice(-3).reverse();

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-sm">
          Bonjour 👋
        </h1>
        <p className="text-white/90 mt-1">
          Voici un aperçu de ton activité sportive et de tes objectifs.
        </p>
      </header>

      {stats && (
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Activités totales"
            value={stats.totalActivities}
            accent="md:col-span-1"
          />
          <StatCard
            label="Durée totale"
            value={stats.totalDuration}
            suffix="min"
            accent="md:col-span-1"
          />
          <StatCard
            label="Calories brûlées"
            value={Math.round(stats.totalCalories)}
            suffix="kcal"
            accent="md:col-span-1"
          />
          <StatCard
            label="Température moyenne"
            value={stats.averageTemperature.toFixed(1)}
            suffix="°C"
            accent="md:col-span-1"
          />
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-white font-semibold text-lg">
              Dernières activités
            </h2>
            <button
              onClick={() => nav("/activites/add")}
              className="text-sm px-3 py-1 rounded-full bg-white/90 text-purple-700 font-semibold shadow hover:bg-white"
            >
              + Nouvelle activité
            </button>
          </div>

          {latestActivities.length === 0 && (
            <p className="text-white/90 text-sm">
              Aucune activité pour l’instant. Ajoute ta première séance ! 💪
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {latestActivities.map((a) => (
              <ActivityCard
                key={a.id}
                act={a}
                onClick={() => nav(`/activites/${a.id}`)}
                onDelete={() => deleteAct(a.id)}
                onToggleAtteinte={() => toggleAtteinte(a.id)}
              />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-white font-semibold text-lg">
              Objectifs récents
            </h2>
            <button
              onClick={() => nav("/objectifs/add")}
              className="text-sm px-3 py-1 rounded-full bg-white/90 text-pink-600 font-semibold shadow hover:bg-white"
            >
              + Nouvel objectif
            </button>
          </div>

          {latestObjectifs.length === 0 && (
            <p className="text-white/90 text-sm">
              Aucun objectif défini. Fixe-toi un challenge ! 🎯
            </p>
          )}

          <div className="space-y-3">
            {latestObjectifs.map((o) => (
              <ObjectiveCard key={o.id} obj={o} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
