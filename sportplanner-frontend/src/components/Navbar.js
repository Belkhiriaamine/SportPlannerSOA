import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClass = (path) =>
    "px-3 py-1 rounded-full text-sm md:text-base transition " +
    (location.pathname.startsWith(path)
      ? "bg-white/90 text-purple-700 shadow"
      : "text-white/90 hover:bg-white/20");

  return (
    <nav className="sticky top-0 z-20 bg-gradient-to-r from-purple-700/80 via-pink-500/80 to-orange-400/80 backdrop-blur border-b border-white/20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-white tracking-tight">
            Sport<span className="text-yellow-300">Planner</span>
          </span>
        </div>

        <div className="flex gap-3">
          <Link to="/" className={linkClass("/")}>
            Dashboard
          </Link>
          <Link to="/activites" className={linkClass("/activites")}>
            Activités
          </Link>
          <Link to="/objectifs" className={linkClass("/objectifs")}>
            Objectifs
          </Link>
        </div>
      </div>
    </nav>
  );
}
