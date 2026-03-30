import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
      <div className="container flex justify-between items-center">
        <Link to="/" className="logo flex items-center gap-2 text-accent font-bold" style={{ fontSize: '1.25rem' }}>
          <BookOpen size={24} />
          <span>SmartLearn</span>
        </Link>
        <div className="nav-links flex gap-4 items-center">
          <Link to="/courses" className="text-secondary hover:text-primary">Courses</Link>
          <Link to="/courses/ranking" className="text-secondary hover:text-primary">Ranking</Link>
          
          {user ? (
            <div className="user-menu flex items-center gap-4">
              <Link to="/dashboard" className="text-secondary hover:text-primary flex items-center gap-1">
                <User size={18} /> Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline flex items-center gap-1" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="auth-links flex gap-2">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
