import { useEffect, useState } from "react";
import { api } from "../api/api";
import { useParams, Link } from "react-router-dom";
import {
  ClockIcon,
  FireIcon,
  MapPinIcon,
  SunIcon,
  CloudIcon,
  CloudArrowDownIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";

export default function DetailsActivite() {
  const { id } = useParams();
  const [act, setAct] = useState(null);

  useEffect(() => {
    api.get(`/activites/${id}`).then((res) => setAct(res.data));
  }, [id]);

  const toggleAtteinte = () => {
    api.put(`/activites/${id}/toggle-atteinte`).then((res) => setAct(res.data));
  };

  if (!act) return <div className="p-6 text-white">Chargement...</div>;

  const weatherIcon = {
    Ensoleillé: <SunIcon className="w-10 h-10 text-yellow-400" />,
    "Partiellement nuageux": (
      <CloudIcon className="w-10 h-10 text-gray-200" />
    ),
    Nuageux: <CloudIcon className="w-10 h-10 text-gray-300" />,
    Pluie: <CloudArrowDownIcon className="w-10 h-10 text-blue-300" />,
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6 md:py-8">
      <div className="bg-white/95 border border-white/70 rounded-2xl shadow-xl p-6 md:p-7">
        <Link
          to="/activites"
          className="text-xs text-purple-600 font-semibold underline"
        >
          ← Retour aux activités
        </Link>

        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-3 capitalize">
          {act.type}
        </h1>
        <p className="text-xs text-gray-500 mt-1">{act.date}</p>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-center gap-2">
            <ClockIcon className="w-5 h-5 text-purple-500" />
            <span className="text-gray-800">{act.dureeMinutes} minutes</span>
          </div>

          <div className="flex items-center gap-2">
            <FireIcon className="w-5 h-5 text-orange-500" />
            <span className="text-gray-800">
              {Math.round(act.caloriesBrulees)} calories brûlées
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-pink-500" />
            <span className="text-gray-800">{act.ville}</span>
          </div>

          {act.temperature !== null && act.temperature !== undefined && (
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs">Température :</span>
              <span className="font-semibold text-gray-800">
                {act.temperature.toFixed(1)} °C
              </span>
            </div>
          )}

          {act.conditions && (
            <div className="flex items-center gap-2 mt-1">
              {weatherIcon[act.conditions] || (
                <CloudIcon className="w-10 h-10 text-gray-300" />
              )}
              <span className="text-sm text-gray-800">{act.conditions}</span>
            </div>
          )}

          {act.conseilMeteo && (
            <p className="mt-3 text-xs bg-purple-50 border border-purple-100 text-purple-700 px-3 py-2 rounded-xl">
              💡 {act.conseilMeteo}
            </p>
          )}

          <div className="mt-4 flex items-center gap-2">
            {act.atteinte ? (
              <CheckCircleIcon className="w-6 h-6 text-green-600" />
            ) : (
              <XCircleIcon className="w-6 h-6 text-red-500" />
            )}
            <span
              className={
                "text-sm font-semibold " +
                (act.atteinte ? "text-green-700" : "text-red-600")
              }
            >
              {act.atteinte
                ? "Activité atteinte et comptabilisée"
                : "Activité non atteinte"}
            </span>
          </div>
        </div>

        <button
          onClick={toggleAtteinte}
          className={
            "mt-6 w-full py-2.5 rounded-xl font-semibold text-white shadow-lg transition " +
            (act.atteinte
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600")
          }
        >
          {act.atteinte ? "Marquer comme non atteinte" : "Marquer comme atteinte"}
        </button>
      </div>
    </div>
  );
}
