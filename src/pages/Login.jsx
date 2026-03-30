import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Mock validation
      if (formData.email.includes('@') && formData.password.length >= 6) {
        login({
          id: 1,
          name: 'Demo User',
          email: formData.email,
          subscription: 'free',
          avatar: 'https://i.pravatar.cc/150?u=1'
        });
        navigate('/dashboard');
      } else {
        setError('Invalid email or password');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="container flex justify-center items-center" style={{ minHeight: 'calc(100vh - 150px)', padding: '2rem 1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem 2rem' }}>
        <div className="flex flex-col items-center mb-6">
          <BookOpen size={48} className="text-accent mb-4" />
          <h2 className="font-bold text-primary" style={{ fontSize: '1.75rem' }}>Welcome Back</h2>
          <p className="text-muted text-sm mt-1">Sign in to continue your learning journey</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 mb-4 p-3 rounded" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)' }}>
            <AlertCircle size={18} />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Email</label>
            <div className="relative flex items-center w-full">
              <span className="absolute left-3 text-muted" style={{ position: 'absolute', left: '12px' }}>
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                className="input-field w-full"
                placeholder="you@example.com"
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group mt-4">
            <div className="flex justify-between items-center w-full">
              <label className="input-label">Password</label>
              <a href="#" className="text-accent text-xs hover:underline">Forgot password?</a>
            </div>
            <div className="relative flex items-center w-full">
              <span className="absolute left-3 text-muted" style={{ position: 'absolute', left: '12px' }}>
                <Lock size={18} />
              </span>
              <input
                type="password"
                name="password"
                className="input-field w-full"
                placeholder="••••••••"
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full mt-6 flex justify-center py-3"
            disabled={isLoading}
            style={{ width: '100%', padding: '0.75rem' }}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-muted text-sm mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-accent hover:underline font-medium">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
