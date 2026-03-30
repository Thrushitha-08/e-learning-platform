import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Mail, Lock, AlertCircle, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', isPremium: false });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      login({
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        subscription: formData.isPremium ? 'premium' : 'free',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=random`
      });
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="container flex justify-center items-center" style={{ minHeight: 'calc(100vh - 150px)', padding: '2rem 1rem' }}>
      <div className="card" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem 2rem' }}>
        <div className="flex flex-col items-center mb-6">
          <BookOpen size={48} className="text-accent mb-4" />
          <h2 className="font-bold text-primary" style={{ fontSize: '1.75rem' }}>Create an Account</h2>
          <p className="text-muted text-sm mt-1">Join thousands of learners today</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 mb-4 p-3 rounded" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)' }}>
            <AlertCircle size={18} />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div className="relative flex items-center w-full">
              <span className="absolute left-3 text-muted" style={{ position: 'absolute', left: '12px' }}>
                <User size={18} />
              </span>
              <input
                type="text"
                name="name"
                className="input-field w-full"
                placeholder="John Doe"
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                value={formData.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="input-group mt-4">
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

          <div className="input-group mt-4 mb-2">
            <label className="input-label">Password</label>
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

          <div 
            className={`mt-6 p-4 border rounded cursor-pointer transition-fast flex items-start gap-3 ${formData.isPremium ? 'border-accent bg-accent-light' : 'border-color'}`}
            style={{ 
              border: `1px solid ${formData.isPremium ? 'var(--accent-primary)' : 'var(--border-color)'}`,
              backgroundColor: formData.isPremium ? 'rgba(99, 102, 241, 0.05)' : 'transparent',
              borderRadius: 'var(--radius-md)'
            }}
            onClick={() => setFormData({...formData, isPremium: !formData.isPremium})}
          >
            <div className="mt-1">
              <input 
                type="checkbox" 
                name="isPremium" 
                id="premium-toggle"
                checked={formData.isPremium}
                onChange={handleChange}
                className="w-4 h-4 text-accent"
                onClick={e => e.stopPropagation()}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-primary">SmartLearn Premium</span>
                <span className="badge badge-premium">PRO</span>
              </div>
              <p className="text-sm text-muted mt-1">Unlock all courses, priority support, and premium project reviews for $9.99/month.</p>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full mt-6 flex justify-center py-3"
            disabled={isLoading}
            style={{ width: '100%', padding: '0.75rem' }}
          >
            {isLoading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-muted text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-accent hover:underline font-medium">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
