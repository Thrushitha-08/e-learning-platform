import React, { useState } from 'react';
import { Upload, Link as LinkIcon, ExternalLink, ShieldAlert, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProjectSubmission = () => {
  const { isPremium } = useAuth();
  const [submission, setSubmission] = useState({ title: '', link: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!isPremium) {
    return (
      <div className="container flex justify-center py-12">
        <div className="card max-w-lg w-full p-8 text-center flex flex-col items-center" style={{ padding: '3rem 2rem', maxWidth: '32rem', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <ShieldAlert size={64} className="text-accent mb-6" />
          <h2 className="text-2xl font-bold text-primary mb-3">Premium Feature</h2>
          <p className="text-secondary mb-8">Project submissions and expert mentor reviews are exclusively available to premium members.</p>
          <div className="w-full bg-tertiary p-6 rounded-lg mb-8" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', width: '100%' }}>
            <h3 className="font-bold text-primary mb-2">Why Upgrade?</h3>
            <ul className="text-left text-sm text-secondary flex flex-col gap-2">
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> Master workflows by building real apps</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> Get detailed code reviews from experts</li>
              <li className="flex items-center gap-2"><CheckCircle size={16} className="text-success" /> Build a portfolio to land your next job</li>
            </ul>
          </div>
          <button className="btn btn-primary w-full py-3" style={{ width: '100%', padding: '0.75rem' }}>Upgrade to Premium ($9.99/mo)</button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submission.title && submission.link) {
      setSubmitted(true);
    }
  };

  return (
    <div className="container py-8 max-w-4xl" style={{ maxWidth: '56rem', margin: '0 auto' }}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
          Submit Your Project
          <span className="badge badge-premium text-xs relative top-[-5px]">PRO</span>
        </h1>
        <p className="text-secondary mt-2">Submit your course capstone projects here. Our mentors will review your code and provide feedback within 48 hours.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid' }}>
        <div className="md:col-span-2">
          {!submitted ? (
            <div className="card p-6" style={{ padding: '2rem' }}>
              <form onSubmit={handleSubmit}>
                <div className="input-group mb-4">
                  <label className="input-label">Project Title</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. E-Commerce Dashboard" 
                    value={submission.title}
                    onChange={(e) => setSubmission({...submission, title: e.target.value})}
                    required
                  />
                </div>
                
                <div className="input-group mb-4">
                  <label className="input-label">Project Repository or Live Link</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>
                      <LinkIcon size={18} />
                    </span>
                    <input 
                      type="url" 
                      className="input-field w-full" 
                      placeholder="https://github.com/..." 
                      style={{ paddingLeft: '2.5rem', width: '100%' }}
                      value={submission.link}
                      onChange={(e) => setSubmission({...submission, link: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="input-group mb-6">
                  <label className="input-label">Additional Comments (Optional)</label>
                  <textarea 
                    className="input-field" 
                    rows="4" 
                    placeholder="Tell us what you struggled with or what you're proud of..."
                    value={submission.description}
                    onChange={(e) => setSubmission({...submission, description: e.target.value})}
                    style={{ resize: 'vertical' }}
                  ></textarea>
                </div>

                <div className="p-4 bg-tertiary rounded-lg mb-6 flex gap-3 items-start" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                  <Upload size={20} className="text-accent mt-0.5 shrink-0" style={{ flexShrink: 0 }} />
                  <div>
                    <h4 className="font-bold text-primary text-sm">File Upload Alternative</h4>
                    <p className="text-secondary text-xs mt-1">If your project isn't hosted online, you can upload a zip file instead. Maximum size: 50MB.</p>
                    <button type="button" className="btn btn-outline mt-3 text-xs py-1 px-3" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Choose File...</button>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary px-8 py-3 w-full md:w-auto" style={{ padding: '0.75rem 2rem' }}>
                  Submit for Review
                </button>
              </form>
            </div>
          ) : (
            <div className="card p-12 text-center flex flex-col items-center">
              <CheckCircle size={64} className="text-success mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-2">Project Submitted!</h3>
              <p className="text-secondary mb-6">Your project has been sent to our mentor team. You will receive detailed feedback via email and in your dashboard within 48 hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn btn-outline">Submit Another Project</button>
            </div>
          )}
        </div>

        <div>
          <h3 className="font-bold text-primary mb-4">Past Submissions</h3>
          
          <div className="card mb-4 border-success" style={{ border: '1px solid var(--success)' }}>
            <div className="card-body p-4" style={{ padding: '1rem' }}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-primary">React Weather App</h4>
                <span className="badge badge-free text-xs bg-success text-white" style={{ backgroundColor: 'var(--success)' }}>Reviewed</span>
              </div>
              <p className="text-xs text-muted mb-3 flex items-center gap-1"><ExternalLink size={12} /> github.com/user/weather-app</p>
              
              <div className="bg-tertiary p-3 rounded text-sm" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)', padding: '0.75rem' }}>
                <p className="font-medium text-accent mb-1 text-xs">Mentor Feedback:</p>
                <p className="text-secondary">"Great structure! I recommend extracting the API logic into a custom hook to keep your components cleaner." - <span className="text-muted">Sarah K.</span></p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body p-4" style={{ padding: '1rem' }}>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-primary">Node API Server</h4>
                <span className="badge badge-level text-xs bg-warning text-white" style={{ backgroundColor: 'var(--warning)', color: '#fff' }}>Pending</span>
              </div>
              <p className="text-xs text-muted">Submitted 12 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSubmission;
