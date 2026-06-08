import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer.jsx';
import AdminRoute from './components/AdminRoute.jsx';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import FeedbackListPage from './pages/FeedbackListPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import SubmitFeedbackPage from './pages/SubmitFeedbackPage.jsx';
import UserDashboard from './pages/UserDashboard.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute userOnly>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/submit-feedback"
            element={
              <ProtectedRoute>
                <SubmitFeedbackPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedbacks"
            element={
              <AdminRoute>
                <FeedbackListPage />
              </AdminRoute>
            }
          />
          <Route
            path="/my-feedbacks"
            element={
              <ProtectedRoute userOnly>
                <FeedbackListPage scope="mine" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
