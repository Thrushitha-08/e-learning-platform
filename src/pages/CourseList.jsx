import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { mockCourses } from '../data/mockData';
import { Search, Filter } from 'lucide-react';

const CourseList = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Web Dev', 'AI', 'Programming'];

  const filteredCourses = mockCourses.filter(course => {
    const matchesCategory = filter === 'All' || course.category === filter;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container" style={{ padding: '0 1rem' }}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-primary font-bold" style={{ fontSize: '2rem' }}>Explore Courses</h1>
          <p className="text-muted mt-1">Discover thousands of courses from top instructors.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
              <Search size={18} />
            </span>
            <input 
              type="text" 
              placeholder="Search courses..." 
              className="input-field w-full"
              style={{ paddingLeft: '2.5rem', width: '100%', marginBottom: 0 }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary flex flex-row items-center gap-2" style={{ height: '42px' }}>
            <Filter size={18} /> Filters
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2" style={{ display: 'flex' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 card">
          <h3 className="text-xl font-medium text-primary mb-2">No courses found</h3>
          <p className="text-muted">Try adjusting your filters or search query.</p>
          <button className="btn btn-primary mt-4" onClick={() => {setFilter('All'); setSearchQuery('');}}>Clear Filters</button>
        </div>
      )}
    </div>
  );
};

export default CourseList;
