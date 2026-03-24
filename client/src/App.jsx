import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import LoginPage from "./features/auth/components/pages/loginPage.jsx";
import SignupPage from "./features/auth/components/pages/signPage.jsx";
import DashboardPage from "./features/dashboard/components/pages/dashboardPage.jsx";
import LogsPage from "./features/logs.jsx";
import ContainersPage from "./features/containers.jsx";
import AlertsPage from "./features/alerts.jsx";
import HistoryPage from "./features/history.jsx";

// Layout
import MainLayout from "./shared/layout/MainLayout.jsx";

// Protected Route
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("devops_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={{ color: "white", textAlign: "center" }}>
        🚀 Loading System...
      </div>
    );
  }

  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" />
            ) : (
              <LoginPage onLogin={setUser} />
            )
          }
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/dashboard" /> : <SignupPage />}
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <MainLayout user={user}>
                <DashboardPage user={user} />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/logs"
          element={
            <ProtectedRoute user={user}>
              <MainLayout user={user}>
                <LogsPage user={user} />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/containers"
          element={
            <ProtectedRoute user={user}>
              <MainLayout user={user}>
                <ContainersPage user={user} />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute user={user}>
              <MainLayout user={user}>
                <AlertsPage user={user} />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute user={user}>
              <MainLayout user={user}>
                <HistoryPage user={user} />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Default Redirect */}
        <Route
          path="*"
          element={<Navigate to={user ? "/dashboard" : "/login"} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
