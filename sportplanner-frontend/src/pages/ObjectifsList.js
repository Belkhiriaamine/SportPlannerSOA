import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link } from "react-router-dom";
import ObjectiveCard from "../components/ObjectiveCard";

export default function ObjectifsList() {
  const [list, setList] = useState([]);

  const loadData = () => {
    api.get("/objectifs").then((res) => setList(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = (id) => {
    setList((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white drop-shadow-sm">
            Objectifs sportifs
          </h1>
          <p className="text-white/90 text-sm mt-1">
            Suis tes challenges et ta progression.
          </p>
        </div>

        <Link
          to="/objectifs/add"
          className="bg-white/90 text-pink-600 font-semibold px-4 py-2 rounded-full shadow hover:bg-white"
        >
          + Nouvel objectif
        </Link>
      </div>

      {list.length === 0 ? (
        <p className="text-white/90">
          Aucun objectif défini. Fixe-toi un nouveau challenge 🎯
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((o) => (
            <ObjectiveCard key={o.id} obj={o} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
