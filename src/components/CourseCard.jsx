import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock } from 'lucide-react';

const CourseCard = ({ course }) => {
  if (!course) return null;
  
  return (
    <Link to={`/courses/${course.id}`} className="card flex-col flex" style={{ height: '100%' }}>
      <div style={{ height: '160px', backgroundColor: 'var(--bg-tertiary)', backgroundImage: `url(${course.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} className="w-full relative">
        {course.premium && (
          <span className="badge badge-premium" style={{ position: 'absolute', top: '10px', right: '10px' }}>Premium</span>
        )}
      </div>
      <div className="card-body flex-col flex gap-2" style={{ flex: 1 }}>
        <div className="flex justify-between items-center">
          <span className="badge badge-level text-xs">{course.level}</span>
          <span className="text-accent font-bold">${course.price}</span>
        </div>
        <h3 className="font-bold text-primary mt-2" style={{ fontSize: '1.1rem' }}>{course.title}</h3>
        <p className="text-secondary text-sm mb-4" style={{ flex: 1 }}>{course.description}</p>
        
        <div className="flex items-center gap-4 text-muted text-sm mt-auto pt-4 border-t border-color" style={{ borderTop: '1px solid var(--border-color)' }}>
          <div className="flex items-center gap-1">
            <Star size={14} className="text-warning" /> {course.rating}
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} /> {course.enrollments}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} /> {course.duration}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
