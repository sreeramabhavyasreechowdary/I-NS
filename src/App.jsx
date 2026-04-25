import { useState } from "react";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Chatbot from "./Chatbot";
import { downloadFIRDraft } from "./fir";
import { logout } from "./auth";
import Profile from "./Profile";

export default function App() {
  const [view, setView] = useState("login");
  const [userProfile, setUserProfile] = useState({
    name: "",
    age: "",
    profession: "",
  });
  const [incidentData, setIncidentData] = useState({
    incidentType: "",
    location: "",
    chatHistory: [],
  });

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Keep UX smooth if user is not signed in yet.
    } finally {
      setUserProfile({ name: "", age: "", profession: "" });
      setIncidentData({ incidentType: "", location: "", chatHistory: [] });
      setView("login");
    }
  };

  const handleGenerateFir = () => {
    const keyIncidentDetails = window.prompt(
      "Enter key incident details (e.g., Harassment by colleague, Date 10th May):",
      "",
    );

    if (keyIncidentDetails === null) return;

    downloadFIRDraft({
      keyIncidentDetails,
      userProfile,
      incidentData,
    });
  };

  const isAuthenticatedArea = view === "profile" || view === "dashboard";

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-orange-300 to-red-400">
      {view === "login" ? (
        <Login onAuthSuccess={() => setView("profile")} />
      ) : null}

      {view === "dashboard" ? (
        <Dashboard
          onOpenProfile={() => setView("profile")}
          onGenerateFir={handleGenerateFir}
        />
      ) : null}

      {view === "profile" ? (
        <Profile
          initialProfile={userProfile}
          onSaveProfile={(profileValues) => {
            setUserProfile(profileValues);
            setView("dashboard");
          }}
          onLogout={handleLogout}
        />
      ) : null}

      {isAuthenticatedArea ? (
        <Chatbot onIncidentUpdate={setIncidentData} />
      ) : null}
    </div>
  );
}
