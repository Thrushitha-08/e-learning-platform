import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockCourses } from '../data/mockData';
import { Award, Check, X, ArrowRight } from 'lucide-react';

const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === courseId);

  const questions = [
    {
      question: "Which of the following is correct?",
      options: ["A is true", "B is true", "Both A and B", "None"],
      answer: 2
    },
    {
      question: "What is the primary function of this module?",
      options: ["Data storage", "UI rendering", "State management", "Routing"],
      answer: 2
    },
    {
      question: "How do you handle side effects in React?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      answer: 1
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!course) return <div>Course not found</div>;

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="container flex justify-center items-center py-12" style={{ padding: '3rem 1rem' }}>
      <div className="card w-full max-w-2xl p-8" style={{ padding: '2rem' }}>
        {!isSubmitted ? (
          <>
            <div className="flex justify-between items-center mb-6" style={{ flexDirection: 'row' }}>
              <h2 className="text-xl font-bold text-primary">Module Quiz: {course.title}</h2>
              <span className="badge badge-level">Question {currentQuestion + 1}/{questions.length}</span>
            </div>

            <div className="bg-tertiary p-6 rounded-lg mb-8" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem' }}>
              <h3 className="text-lg font-medium text-primary">{questions[currentQuestion].question}</h3>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              {questions[currentQuestion].options.map((option, idx) => (
                <div 
                  key={idx}
                  onClick={() => setSelectedOption(idx)}
                  className={`p-4 border rounded-lg cursor-pointer transition-fast flex items-center gap-3 ${selectedOption === idx ? 'border-accent bg-accent-light text-primary' : 'border-color text-secondary hover:bg-tertiary'}`}
                  style={{
                    border: `2px solid ${selectedOption === idx ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    backgroundColor: selectedOption === idx ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem'
                  }}
                >
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedOption === idx ? 'border-accent bg-accent' : 'border-muted'}`} style={{ width: '20px', height: '20px', borderRadius: '50%', border: `1px solid ${selectedOption === idx ? 'var(--accent-primary)' : 'var(--text-muted)'}`, backgroundColor: selectedOption === idx ? 'var(--accent-primary)' : 'transparent' }}>
                    {selectedOption === idx && <div className="w-2 h-2 rounded-full bg-white" style={{ width: '8px', height: '8px', backgroundColor: '#fff', borderRadius: '50%' }}></div>}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end" style={{ justifyContent: 'flex-end', display: 'flex' }}>
              <button 
                onClick={handleNext} 
                disabled={selectedOption === null}
                className={`btn btn-primary px-8 flex items-center gap-2 flex-row py-3`}
                style={{ opacity: selectedOption === null ? 0.5 : 1, padding: '0.75rem 2rem' }}
              >
                {currentQuestion === questions.length - 1 ? 'Submit Quiz' : 'Next Question'} <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8 flex flex-col items-center">
            <Award size={80} className="text-warning mb-6" />
            <h2 className="text-3xl font-bold text-primary mb-2">Quiz Completed!</h2>
            <p className="text-secondary mb-8">You scored {score} out of {questions.length}</p>
            
            <div className="w-full max-w-sm mb-8">
              <div className="flex justify-between mb-2">
                <span className="text-muted text-sm">Score</span>
                <span className="text-accent font-bold">{Math.round((score/questions.length)*100)}%</span>
              </div>
              <div className="w-full bg-secondary h-3 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: '999px', height: '0.75rem' }}>
                <div 
                  className="bg-accent h-full" 
                  style={{ width: `${(score/questions.length)*100}%`, backgroundColor: score > 1 ? 'var(--success)' : 'var(--accent-primary)', height: '100%' }}
                ></div>
              </div>
            </div>

            <div className="flex gap-4 w-full justify-center">
              <button onClick={() => navigate('/dashboard')} className="btn btn-outline">Back to Dashboard</button>
              <button onClick={() => navigate('/leaderboard')} className="btn btn-primary">View Leaderboard</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
