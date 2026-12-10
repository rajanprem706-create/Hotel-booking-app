import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import HotelList from "./components/HotelList";
import HotelDetails from "./components/HotelDetails";
import Booking from "./components/Booking";
import MyBooking from "./components/MyBooking";
import Login from "./components/Login";
import Register from "./components/Register";
import { api } from "./api";
import "./App.css";

function App() {
  // ---------- auth ----------
  const [authView, setAuthView] = useState(null); // null | "login" | "register"
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  // ---------- hotels ----------
  const [hotels, setHotels] = useState([]);
  const [hotelsLoading, setHotelsLoading] = useState(true);
  const [hotelsError, setHotelsError] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);

  // ---------- bookings ----------
  const [bookings, setBookings] = useState([]);

  const loadHotels = useCallback(async (filters = {}) => {
    setHotelsLoading(true);
    setHotelsError("");
    try {
      const params = new URLSearchParams();
      if (filters.destination?.trim()) params.set("destination", filters.destination.trim());
      if (filters.guests) params.set("guests", filters.guests);
      const qs = params.toString();
      setHotels(await api(`/hotels${qs ? `?${qs}` : ""}`));
    } catch (err) {
      setHotelsError(err.message);
    } finally {
      setHotelsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHotels();
  }, [loadHotels]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setBookings([]);
  }, []);

  // Load this user's bookings whenever someone logs in
  useEffect(() => {
    if (!user) return;
    api("/bookings/my")
      .then(setBookings)
      .catch((err) => {
        if (err.status === 401) handleLogout(); // token expired
      });
  }, [user, handleLogout]);

  const handleAuthSuccess = ({ token, user }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
    setAuthView(null);
  };

  const handleBook = (hotel) => {
    setSelectedHotel(hotel);
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookingConfirmed = (booking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      const updated = await api(`/bookings/${id}/cancel`, { method: "PATCH" });
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <Navbar
        user={user}
        onOpenLogin={() => setAuthView("login")}
        onLogout={handleLogout}
      />

      {!user && authView === "login" && (
        <Login
          onLoginSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setAuthView("register")}
        />
      )}

      {!user && authView === "register" && (
        <Register
          onRegisterSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setAuthView("login")}
        />
      )}

      <Home onSearch={loadHotels} />

      <HotelList
        hotels={hotels}
        loading={hotelsLoading}
        error={hotelsError}
        onBook={handleBook}
      />

      <HotelDetails hotel={selectedHotel || hotels[0] || null} onBook={handleBook} />

      <Booking
        selectedHotel={selectedHotel}
        user={user}
        onRequireLogin={() => {
          setAuthView("login");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onBookingConfirmed={handleBookingConfirmed}
      />

      <MyBooking user={user} bookings={bookings} onCancel={handleCancelBooking} />
    </div>
  );
}

export default App;
