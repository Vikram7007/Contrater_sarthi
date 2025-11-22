import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SearchResultsPage from "./pages/SearchResultsPage";
import ContractorProfilePage from "./pages/ContractorProfilePage";
import BookingFlow from "./pages/BookingFlow";
import LoginSignup from "./pages/LoginSignup";
import UserDashboard from "./pages/UserDashboard";
import Chat from "./components/Chat";
import Footer from "./components/Footer";
import ContractorBookingPage from "./pages/ContractorBookingPage";
import MapView from "./components/MapView";   // ✅ MapView import added
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <Router>
      {/* Login Modal */}
      {showLogin && <LoginSignup onClose={() => setShowLogin(false)} />}

      <Routes>
        <Route path="/" element={<HomePage setShowLogin={setShowLogin} />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/contractor/:id" element={<ContractorProfilePage />} />
        <Route path="/booking" element={<BookingFlow />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/contractor-booking/:id" element={<ContractorBookingPage />} />
        <Route path="/map" element={<MapView />} /> {/* ✅ Map route */}
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
