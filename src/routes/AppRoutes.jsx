import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Collections from "../pages/Collections";
import CollectionDetails from "../pages/CollectionDetails";
import About from "../pages/About";
import Contact from "../pages/Contact";

function AppRoutes({ favorites, onToggleFavorite, onBookAppointment }) {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onBookAppointment={onBookAppointment}
          />
        }
      />

      <Route
        path="/collections"
        element={
          <Collections
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        }
      />

      <Route
        path="/collections/:id"
        element={
          <CollectionDetails
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onBookAppointment={onBookAppointment}
          />
        }
      />

      <Route
        path="/about"
        element={<About onBookAppointment={onBookAppointment} />}
      />

      <Route
        path="/contact"
        element={<Contact onBookAppointment={onBookAppointment} />}
      />
    </Routes>
  );
}

export default AppRoutes;
