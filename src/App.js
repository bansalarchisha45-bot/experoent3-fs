import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Analytics from "./pages/Analytics";
import Compose from "./pages/Compose";

import Layout from "./components/Layout";
import ProtectedRoute from "./auth/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* 🔓 Public Route */}
        <Route path="/" element={<Login />} />

        {/* 🔐 Protected Routes */}

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/compose"
          element={
            <ProtectedRoute>
              <Layout>
                <Compose />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Optional: Default redirect (if route not found) */}
        <Route path="*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;