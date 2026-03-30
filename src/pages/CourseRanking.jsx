import React from 'react';
import { mockCourses } from '../data/mockData';
import { Star, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseRanking = () => {
  // Sort courses by rating and enrollments
  const rankedCourses = [...mockCourses].sort((a, b) => {
    if (b.rating !== a.rating) {
      return b.rating - a.rating;
    }
    return b.enrollments - a.enrollments;
  });

  return (
    <div className="container py-8 flex-col" style={{ display: 'flex' }}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary flex items-center gap-3 mb-2 flex-row">
          <TrendingUp className="text-accent" size={32} /> 
          Highest Rated Courses
        </h1>
        <p className="text-secondary">Explore the most popular and highly rated courses chosen by our global community.</p>
      </div>

      <div className="flex flex-col gap-4">
        {rankedCourses.map((course, index) => (
          <Link 
            key={course.id} 
            to={`/courses/${course.id}`}
            className="card flex flex-col md:flex-row p-4 gap-6 hover:-translate-y-1 transition-fast items-center"
            style={{ padding: '1.5rem', display: 'flex' }}
          >
            <div className="flex items-center justify-center font-bold text-4xl text-muted w-16" style={{ width: '4rem', display: 'flex', justifyContent: 'center' }}>
              #{index + 1}
            </div>
            
            <div className="w-full md:w-48 h-32 bg-tertiary rounded-lg shrink-0 relative overflow-hidden" style={{ width: '12rem', height: '8rem', backgroundColor: 'var(--bg-tertiary)', backgroundImage: `url(${course.image})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: 'var(--radius-md)', flexShrink: 0 }}>
              {course.premium && (
                <span className="badge badge-premium absolute top-2 right-2" style={{ position: 'absolute', top: '8px', right: '8px' }}>PRO</span>
              )}
            </div>

            <div className="flex-1 flex flex-col justify-center gap-2" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="flex items-center gap-2 mb-1 flex-row">
                <span className="badge badge-level text-xs">{course.category}</span>
                <span className="badge badge-level text-xs">{course.level}</span>
              </div>
              <h2 className="text-xl font-bold text-primary">{course.title}</h2>
              <p className="text-secondary text-sm line-clamp-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{course.description}</p>
              
              <div className="flex items-center gap-6 mt-2 flex-row text-sm">
                <div className="flex items-center gap-1 text-warning font-bold flex-row">
                  <Star size={16} className="fill-warning" /> {course.rating}
                </div>
                <div className="flex items-center gap-1 text-muted flex-row">
                  <Users size={16} /> {course.enrollments.toLocaleString()} students
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end justify-center shrink-0 w-32" style={{ width: '8rem', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
              <p className="text-2xl font-bold text-accent">${course.price}</p>
              <button className="btn btn-primary mt-3 text-sm px-4" style={{ padding: '0.4rem 1rem' }}>View Course</button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CourseRanking;
