import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockCourses, userProgress } from '../data/mockData';
import { Link } from 'react-router-dom';
import { PlayCircle, Award, Clock } from 'lucide-react';

const Dashboard = () => {
  const { user, isPremium } = useAuth();

  // Get enrolled courses based on user progress mock data
  const enrolledCourses = mockCourses.filter(c => userProgress[c.id]);

  return (
    <div className="container" style={{ padding: '0 1rem' }}>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-primary font-bold" style={{ fontSize: '2rem' }}>Welcome back, {user?.name || 'Student'}!</h1>
          <p className="text-muted">Ready to continue your learning journey?</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-secondary">Status</p>
            {isPremium ? (
              <span className="badge badge-premium">Premium Member</span>
            ) : (
              <span className="badge badge-free">Free Plan</span>
            )}
          </div>
          <img 
            src={user?.avatar || 'https://via.placeholder.com/150'} 
            alt="Profile" 
            className="rounded-full"
            style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2px solid var(--border-color)' }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>
              <PlayCircle size={28} />
            </div>
            <div>
              <p className="text-muted text-sm font-medium">Courses in Progress</p>
              <h3 className="text-2xl font-bold text-primary">{enrolledCourses.length}</h3>
            </div>
          </div>
        </div>
        
        <div className="card p-6" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
              <Award size={28} />
            </div>
            <div>
              <p className="text-muted text-sm font-medium">Completed Courses</p>
              <h3 className="text-2xl font-bold text-primary">0</h3>
            </div>
          </div>
        </div>

        <div className="card p-6" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
              <Clock size={28} />
            </div>
            <div>
              <p className="text-muted text-sm font-medium">Learning Hours</p>
              <h3 className="text-2xl font-bold text-primary">12.5h</h3>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-primary mb-4">Continue Learning</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {enrolledCourses.map(course => {
          const progress = userProgress[course.id].progress;
          return (
            <div key={course.id} className="card p-5 flex gap-4 items-center" style={{ padding: '1.25rem' }}>
              <div 
                className="bg-tertiary rounded" 
                style={{ width: '120px', height: '80px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}
              ></div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-primary">{course.title}</h3>
                  <span className="text-accent text-sm font-medium">{progress}%</span>
                </div>
                <p className="text-muted text-sm mb-3">Next: {course.videos.find(v => v.id === userProgress[course.id].lastWatched)?.title || 'Continuing...'}</p>
                
                <div className="w-full bg-secondary rounded-full h-2 mb-4" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: '999px', height: '0.5rem' }}>
                  <div 
                    className="bg-accent rounded-full h-2" 
                    style={{ backgroundColor: 'var(--accent-primary)', width: `${progress}%`, borderRadius: '999px', height: '100%' }}
                  ></div>
                </div>
                
                <Link to={`/learning/${course.id}/${userProgress[course.id].lastWatched}`} className="btn btn-outline" style={{ fontSize: '0.875rem', padding: '0.4rem 0.8rem' }}>
                  Resume Course
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {!isPremium && (
        <div className="mt-8 card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(236, 72, 153, 0.1))', borderColor: 'var(--accent-primary)' }}>
          <div className="card-body flex justify-between items-center">
            <div>
              <h3 className="font-bold text-primary text-lg flex items-center gap-2">
                Upgrade to Premium <span className="badge badge-premium">PRO</span>
              </h3>
              <p className="text-secondary mt-1">Unlock all advanced courses, exclusive projects, and priority mentor feedback.</p>
            </div>
            <button className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>Upgrade Now</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
