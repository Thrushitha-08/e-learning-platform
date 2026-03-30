import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockCourses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Play, CheckCircle, ChevronLeft, ChevronRight, List } from 'lucide-react';

const VideoLearning = () => {
  const { courseId, videoId } = useParams();
  const { isPremium } = useAuth();
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(true);

  const course = mockCourses.find(c => c.id === courseId);
  const videoIndex = course?.videos.findIndex(v => v.id === videoId);
  const video = course?.videos[videoIndex];

  if (!course || !video) return <div>Video not found</div>;

  const handleNext = () => {
    if (videoIndex < course.videos.length - 1) {
      const nextVideo = course.videos[videoIndex + 1];
      if (nextVideo.isFree || isPremium) {
        navigate(`/learning/${course.id}/${nextVideo.id}`);
      } else {
        alert("This video requires a premium subscription.");
      }
    } else {
      navigate(`/quiz/${course.id}`);
    }
  };

  const handlePrev = () => {
    if (videoIndex > 0) {
      navigate(`/learning/${course.id}/${course.videos[videoIndex - 1].id}`);
    }
  };

  return (
    <div className="container" style={{ padding: 0, maxWidth: '100%' }}>
      <div className="flex h-full w-full bg-secondary" style={{ minHeight: 'calc(100vh - 72px)', backgroundColor: 'var(--bg-primary)' }}>
        {/* Main Content */}
        <div className="flex-1 flex flex-col" style={{ flex: '1', display: 'flex', flexDirection: 'column' }}>
          {/* Video Player Header */}
          <div className="bg-secondary p-4 flex justify-between items-center border-b border-color" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
            <h2 className="text-primary font-bold md:text-lg hidden md:block">{course.title}</h2>
            <div className="flex items-center gap-4 ml-auto" style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'row' }}>
              <button onClick={handlePrev} disabled={videoIndex === 0} className={`btn ${videoIndex === 0 ? 'text-muted' : 'btn-outline'}`} style={{ padding: '0.4rem 0.8rem' }}>
                <ChevronLeft size={18} /> Prev
              </button>
              <button onClick={handleNext} className="btn btn-primary flex gap-2 items-center" style={{ padding: '0.4rem 0.8rem', flexDirection: 'row' }}>
                {videoIndex === course.videos.length - 1 ? 'Take Quiz' : 'Next'} <ChevronRight size={18} />
              </button>
              <button className="btn btn-outline" onClick={() => setShowSidebar(!showSidebar)}>
                <List size={18} />
              </button>
            </div>
          </div>

          {/* Video Player Area */}
          <div className="flex-1 bg-black flex items-center justify-center relative" style={{ flex: 1, backgroundColor: '#000', minHeight: '50vh' }}>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <Play size={64} className="text-white opacity-50 hover:opacity-100 cursor-pointer transition-fast mb-4" />
              <p className="text-white text-xl font-medium">{video.title}</p>
              <p className="text-gray-400 mt-2">Duration: {video.duration}</p>
            </div>
          </div>

          {/* Video Info */}
          <div className="p-6 bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
            <h1 className="text-2xl font-bold text-primary mb-2">Lesson {videoIndex + 1}: {video.title}</h1>
            <p className="text-secondary mb-4">In this lesson, you will learn the fundamental concepts that piece together the architecture we discussed previously.</p>
            <div className="flex gap-4">
              <button className="btn btn-outline">Notes</button>
              <button className="btn btn-outline">Resources</button>
            </div>
          </div>
        </div>

        {/* Course Playlist Sidebar */}
        {showSidebar && (
          <div className="w-80 bg-tertiary border-l border-color overflow-y-auto hidden lg:block" style={{ width: '320px', backgroundColor: 'var(--bg-secondary)', borderLeft: '1px solid var(--border-color)', height: 'calc(100vh - 72px)', overflowY: 'auto' }}>
            <div className="p-4 border-b border-color">
              <h3 className="font-bold text-primary">Course Content</h3>
              <p className="text-sm text-muted mt-1">{course.videos.length} lessons</p>
            </div>
            <div>
              {course.videos.map((v, idx) => {
                const isActive = v.id === videoId;
                const canWatch = v.isFree || isPremium;
                return (
                  <div 
                    key={v.id} 
                    onClick={() => canWatch && navigate(`/learning/${course.id}/${v.id}`)}
                    className={`p-4 border-b border-color flex gap-3 cursor-pointer transition-fast ${isActive ? 'bg-tertiary border-l-4 border-accent' : 'hover:bg-tertiary'}`}
                    style={{ 
                      borderBottom: '1px solid var(--border-color)', 
                      backgroundColor: isActive ? 'var(--bg-tertiary)' : 'transparent',
                      borderLeft: isActive ? '4px solid var(--accent-primary)' : '4px solid transparent',
                      opacity: canWatch ? 1 : 0.6
                    }}
                  >
                    <div className="mt-1">
                      {isActive ? <Play size={16} className="text-accent" /> : <CheckCircle size={16} className={idx < videoIndex ? 'text-success' : 'text-muted'} />}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${isActive ? 'text-accent' : 'text-primary'}`}>{idx + 1}. {v.title}</p>
                      <p className="text-xs text-secondary mt-1">{v.duration}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoLearning;
