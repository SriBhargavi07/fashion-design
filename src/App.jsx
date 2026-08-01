import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import AppointmentModal from "./components/AppointmentModal";
import FavoritesDrawer from "./components/FavoritesDrawer";
import AuthModal from "./components/AuthModal";

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("mv_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("mv_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [appointmentInitialData, setAppointmentInitialData] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("mv_favorites", JSON.stringify(favorites));
    } catch (e) {
      console.error("Failed to save favorites to localStorage", e);
    }
  }, [favorites]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem("mv_user", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("mv_user");
      }
    } catch (e) {
      console.error("Failed to sync user session", e);
    }
  }, [currentUser]);

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.id === item.id);
      if (exists) {
        return prev.filter((f) => f.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  const handleLogin = (email, password) => {
    const user = {
      name: email.split("@")[0].replace(".", " ").toUpperCase(),
      email
    };
    setCurrentUser(user);
  };

  const handleRegister = (name, email, password) => {
    const user = {
      name,
      email
    };
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const openAppointment = (data = null) => {
    setAppointmentInitialData(data);
    setIsAppointmentOpen(true);
  };

  return (
    <>
      <Navbar
        favoritesCount={favorites.length}
        currentUser={currentUser}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenAppointment={() => openAppointment()}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />

      <main>
        <AppRoutes
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onBookAppointment={openAppointment}
        />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="font-serif" style={{ fontSize: "1.8rem", color: "#FFF", letterSpacing: "2px" }}>
              FASHION STUDIO
            </h3>
            <p>
              Fashion Studio • Paris • New York • Tokyo. Crafting modern fashion, elegant evening gowns, suits, and custom dresses.
            </p>
          </div>

          <div className="footer-col">
            <h4>Collections</h4>
            <ul>
              <li><a href="/collections">Gowns</a></li>
              <li><a href="/collections">Dresses</a></li>
              <li><a href="/collections">Bridal</a></li>
              <li><a href="/collections">Menswear</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="#bespoke-studio">Design Outfit</a></li>
              <li><a href="/about">Our Locations</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="/contact">Book Fitting</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Fashion Studio. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals */}
      <AppointmentModal
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
        initialData={appointmentInitialData}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        onRemoveFavorite={removeFavorite}
        onBookAppointment={() => openAppointment()}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </>
  );
}

export default App;