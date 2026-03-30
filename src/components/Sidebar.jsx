import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Book, Award, FileUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { isPremium } = useAuth();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/courses', icon: Book, label: 'All Courses' },
    { path: '/leaderboard', icon: Award, label: 'Leaderboard' },
    { path: '/projects', icon: FileUp, label: 'Projects', premiumOnly: true },
  ];

  return (
    <aside className="sidebar flex-col" style={{ width: '250px', backgroundColor: 'var(--bg-secondary)', borderRight: '1px solid var(--border-color)', padding: '1.5rem', display: 'flex' }}>
      <div className="sidebar-nav flex-col gap-2" style={{ display: 'flex' }}>
        {navItems.map((item) => {
          if (item.premiumOnly && !isPremium) return null;
          
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-2 py-2 px-4 ${isActive ? 'text-accent font-medium' : 'text-secondary'} hover:bg-tertiary`}
              style={{ borderRadius: 'var(--radius-md)', transition: 'background-color 0.2s', backgroundColor: isActive ? 'var(--bg-tertiary)' : 'transparent' }}
            >
              <item.icon size={20} className={isActive ? 'text-accent' : 'text-muted'} />
              <span>{item.label}</span>
              {item.premiumOnly && <span className="badge badge-premium ml-auto" style={{ fontSize: '0.6rem', padding: '0.1rem 0.3rem' }}>PRO</span>}
            </Link>
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
