import { useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Auth from './pages/Auth';
import Admin from './pages/Admin';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const navigate = useNavigate();
  const isAdminPage = useLocation().pathname.startsWith('/admin');

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    navigate(user.role === 'admin' ? '/admin' : '/');
  };
  const logout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/');
  };

  return (
    <>
      <Navbar user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/signin" element={<Auth key="in" onLogin={login} />} />
        <Route path="/signup" element={<Auth key="up" signup onLogin={login} />} />
        <Route path="/admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/signin" />} />
      </Routes>
      {!isAdminPage && <Footer />}
    </>
  );
}