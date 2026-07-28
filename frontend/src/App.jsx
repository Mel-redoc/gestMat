import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth }   from './context/AuthContext';
import { ThemeProvider }           from './context/ThemeContext';
import Sidebar       from './components/Sidebar';
import Login         from './pages/Login';
import AjoutMateriel from './pages/AjoutMateriel';
import ListeMateriel from './pages/ListeMateriel';
import Bilan         from './pages/Bilan';

const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <main style={{
        marginLeft: 230,
        padding: '2rem',
        minHeight: '100vh',
        flex: 1,
        background: 'var(--bg)',
        transition: 'var(--trans)',
      }}>
        {children}
      </main>
    </div>
  ) : <Navigate to="/" />;
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/"      element={<Login />} />
            <Route path="/ajout" element={<PrivateRoute><AjoutMateriel /></PrivateRoute>} />
            <Route path="/liste" element={<PrivateRoute><ListeMateriel /></PrivateRoute>} />
            <Route path="/bilan" element={<PrivateRoute><Bilan /></PrivateRoute>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}