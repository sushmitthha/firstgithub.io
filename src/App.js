import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/CustomerApplicationForm/Dashboard";
import LoanApplicationForm from "./pages/CustomerApplicationForm/LoanApplicationForm";
import EmploymentStep from "./pages/CustomerApplicationForm/EmploymentStep"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [showDashboard, setShowDashboard] = useState(true);
  const [username, setUsername] = useState("Sushmitha");

  const handleStartNewApplication = () => {
    setShowDashboard(false);
  };

  const handleApplicationSubmit = () => {
    setShowDashboard(true);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* ✅ Dashboard (Home) */}
          <Route
            path="/"
            element={
              showDashboard ? (
                <Dashboard
                  username={username}
                  onStartNewApplication={handleStartNewApplication}
                />
              ) : (
                <LoanApplicationForm onApplicationComplete={handleApplicationSubmit} />
              )
            }
          />

          {/* ✅ Employment Details Page (Backend Integration Route) */}
          <Route path="/loan/:loanId/employment" element={<EmploymentStep />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
