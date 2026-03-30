import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockCourses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Play, Lock, CheckCircle, Star, Users, Clock, ShieldCheck } from 'lucide-react';

const CourseDetail = () => {
  const { id } = useParams();
  const { isPremium, user } = useAuth();
  const navigate = useNavigate();
  
  const course = mockCourses.find(c => c.id === id);

  if (!course) {
    return <div className="container text-center py-12"><h2 className="text-primary text-2xl">Course not found</h2></div>;
  }

  const handleEnroll = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    // Simulation: redirect to first video
    navigate(`/learning/${course.id}/${course.videos[0].id}`);
  };

  return (
    <div className="container flex-col gap-8" style={{ padding: '0 1rem', display: 'flex' }}>
      {/* Hero Section */}
      <div className="card w-full mb-8 relative overflow-hidden text-center justify-center items-center py-8" style={{ minHeight: '350px', backgroundColor: 'var(--bg-tertiary)', backgroundImage: `url(${course.image})`, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', flexDirection: 'column' }}>
        <div className="absolute inset-0 bg-black opacity-70"></div>
        <div className="relative z-10 max-w-3xl px-4 flex flex-col items-center">
          <div className="flex gap-2 mb-4 justify-center" style={{ flexDirection: 'row' }}>
            <span className="badge badge-level">{course.level}</span>
            <span className="badge" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>{course.category}</span>
          </div>
          <h1 className="text-white font-bold text-3xl md:text-5xl mb-4">{course.title}</h1>
          <p className="text-gray-300 text-lg mb-6">{course.description}</p>
          
          <div className="flex items-center gap-6 justify-center flex-row text-white mb-8">
            <div className="flex items-center gap-2"><Star className="text-warning fill-warning" size={20} /> <span className="font-bold">{course.rating}</span> ({course.enrollments.toLocaleString()} students)</div>
            <div className="flex items-center gap-2"><Clock size={20} /> <span>{course.duration}</span></div>
          </div>

          <button onClick={handleEnroll} className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem' }}>
            Start Learning Now
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8" style={{ display: 'flex' }}>
        {/* Main Content */}
        <div className="flex-1" style={{ flex: '1' }}>
          <h2 className="text-2xl font-bold text-primary mb-6">Course Content</h2>
          <div className="card mb-8">
            <div className="card-body p-0" style={{ padding: 0 }}>
              {course.videos.map((video, index) => {
                const canWatch = video.isFree || isPremium;
                
                return (
                  <div key={video.id} className="flex items-center justify-between p-4 border-b border-color hover-bg" style={{ borderBottom: index < course.videos.length - 1 ? '1px solid var(--border-color)' : 'none', transition: 'background-color var(--transition-fast)' }}>
                    <div className="flex items-center gap-4 flex-row">
                      <div className={`p-2 rounded-full flex items-center justify-center ${canWatch ? 'bg-primary text-accent hover:bg-tertiary cursor-pointer' : 'bg-secondary text-muted'}`} style={{ backgroundColor: canWatch ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-tertiary)', color: canWatch ? 'var(--accent-primary)' : 'var(--text-muted)' }} onClick={() => canWatch && navigate(`/learning/${course.id}/${video.id}`)}>
                        {canWatch ? <Play size={20} /> : <Lock size={20} />}
                      </div>
                      <div>
                        <p className={`font-medium ${canWatch ? 'text-primary' : 'text-muted'}`}>{index + 1}. {video.title}</p>
                        <p className="text-sm text-secondary flex items-center gap-2 flex-row">
                          <Play size={12} /> {video.duration}
                        </p>
                      </div>
                    </div>
                    <div>
                      {video.isFree ? (
                        <span className="badge badge-free text-xs">Free Preview</span>
                      ) : !isPremium ? (
                        <span className="badge bg-tertiary text-muted text-xs" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>Premium</span>
                      ) : (
                        <CheckCircle size={20} className="text-success" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div style={{ width: '100%', maxWidth: '350px' }}>
          {!isPremium && course.videos.some(v => !v.isFree) && (
            <div className="card mb-6 border-accent" style={{ border: '1px solid var(--accent-primary)', background: 'linear-gradient(to bottom, rgba(99, 102, 241, 0.05), transparent)' }}>
              <div className="card-body">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2 mb-2 flex-row">
                  <ShieldCheck className="text-accent" /> Unlock All Content
                </h3>
                <p className="text-sm text-secondary mb-4">This course contains premium lessons. Upgrade your subscription to unlock all videos and resources.</p>
                <div className="flex justify-between items-end mb-4 flex-row">
                  <span className="text-3xl font-bold text-primary">$9.99<span className="text-sm text-muted font-normal">/mo</span></span>
                </div>
                <button className="btn btn-primary w-full" style={{ width: '100%', padding: '0.75rem' }}>Subscribe Now</button>
              </div>
            </div>
          )}

          <div className="card">
            <div className="card-body">
              <h3 className="font-bold text-primary mb-4 text-lg">What you'll learn</h3>
              <ul className="flex flex-col gap-3">
                {['Build real-world projects', 'Master core concepts', 'Best practices and design patterns', 'Deployment and hosting'].map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-secondary items-start flex-row">
                    <CheckCircle size={18} className="text-success mt-0.5 shrink-0" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
