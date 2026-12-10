import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { AudioProvider } from "./context/AudioContext";
import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmergencyModal from "./components/EmergencyModal";
import MiniAudioBar from "./components/MiniAudioBar";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import ExercisesPage from "./pages/ExercisesPage";
import HelplinesPage from "./pages/HelplinesPage";
import AwarenessPage from "./pages/AwarenessPage";
import MusicPage from "./pages/MusicPage";
import MoodTrackerPage from "./pages/MoodTrackerPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import SelfCheckPage from "./pages/SelfCheckPage";

export default function App() {
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <AudioProvider>
            <div className="flex min-h-screen flex-col">
              <Navbar onOpenEmergency={() => setEmergencyOpen(true)} />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/exercises" element={<ExercisesPage />} />
                  <Route path="/helplines" element={<HelplinesPage />} />
                  <Route path="/awareness" element={<AwarenessPage />} />
                  <Route path="/music" element={<MusicPage />} />
                  <Route path="/mood-tracker" element={<MoodTrackerPage />} />
                  <Route path="/self-check" element={<SelfCheckPage />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute requireAdminRole>
                        <AdminDashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </main>
              <Footer />
              <MiniAudioBar />
              <EmergencyModal
                isOpen={emergencyOpen}
                onClose={() => setEmergencyOpen(false)}
              />
            </div>
          </AudioProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
