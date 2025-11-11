import './css/App.css'

// ROUTE IMPORT
import { Routes, Route } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import SidebarLayout from "./layouts/SidebarLayout";

// Auth
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

// Dashboard
import DashboardPage from "./pages/dashboard/DashboardPage";
import DashboardDetail from "./pages/dashboard/DashboardDetail";

// Maps
import MapsPage from "./pages/maps/MapsPage";
import MapsDetail from "./pages/maps/MapsDetail";

// Review
import ReviewPage from "./pages/review/ReviewPage";
import ReviewDetail from "./pages/review/ReviewDetail";

// Save
import SavePage from "./pages/save/SavePage";

// Setting
import SettingPage from "./pages/setting/SettingPage";
import SettingAkun from "./pages/setting/SettingAkun";

function App() {

  return (
    <Routes>

      {/* Layout tanpa sidebar */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      {/* Layout dengan sidebar */}
      <Route element={<SidebarLayout />}>
        {/* Dashboard */}
        <Route index element={<DashboardPage />} />
        <Route path="dashboard/:id" element={<DashboardDetail />} />

        {/* Maps */}
        <Route path="maps" element={<MapsPage />} />
        <Route path="maps/:id" element={<MapsDetail />} />

        {/* Review */}
        <Route path="review" element={<ReviewPage />} />
        <Route path="review/:id" element={<ReviewDetail />} />

        {/* Save */}
        <Route path="save" element={<SavePage />} />

        {/* Setting */}
        <Route path="setting" element={<SettingPage />} />
        <Route path="setting/akun" element={<SettingAkun />} />
      </Route>

      {/* Not Found */}
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>
  )
}

export default App
