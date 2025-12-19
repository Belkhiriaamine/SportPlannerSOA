import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import ActivitesList from "./pages/ActivitesList";
import AddActivite from "./pages/AddActivite";
import DetailsActivite from "./pages/DetailsActivite";
import ObjectifsList from "./pages/ObjectifsList";
import AddObjectif from "./pages/AddObjectif";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/activites" element={<ActivitesList />} />
        <Route path="/activites/add" element={<AddActivite />} />
        <Route path="/activites/:id" element={<DetailsActivite />} />

        <Route path="/objectifs" element={<ObjectifsList />} />
        <Route path="/objectifs/add" element={<AddObjectif />} />
      </Routes>
    </BrowserRouter>
  );
}
