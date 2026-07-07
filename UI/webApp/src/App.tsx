import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from "./pages/LandingPage/LandingPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import RegisterPage from './pages/RegisterPage/RegisterPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import LanguagePage from './pages/LanguagePage/LanguagePage';
import FrameworkPage from './pages/FrameworkPage/FrameworkPage';
import ExercisePage from './pages/ExercisePage/ExercisePage';
import ExerciseDetailPage from './pages/ExerciseDetailPage/ExerciseDetailPage';
import SearchPage from './pages/SearchPage/SearchPage';
import StackRecommendationPage from './pages/StackRecommendationPage/StackRecommendationPage';
import ProjectsPage from './pages/ProjectsPage/ProjectsPage';
import { ProtectedRoute, PublicOnlyRoute } from './components/Auth/RouteGuards';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/lenguajes" element={<LanguagePage />} />
          <Route path="/frameworks" element={<FrameworkPage />} />
          <Route path="/ejercicios" element={<ExercisePage />} />
          <Route path="/ejercicios/:exerciseId" element={<ExerciseDetailPage />} />
          <Route path="/busqueda" element={<SearchPage />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/recomendacion-stack" element={<StackRecommendationPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
