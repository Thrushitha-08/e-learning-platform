import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Trophy, Medal, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Leaderboard = () => {
  const chartData = {
    labels: ['Alex M.', 'Sarah K.', 'David T.', 'Emma W.', 'James L.'],
    datasets: [
      {
        label: 'Learning Points',
        data: [12500, 10200, 9800, 8400, 7100],
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderColor: 'rgb(99, 102, 241)',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'Quiz Scores',
        data: [8200, 9100, 7500, 8800, 6200],
        backgroundColor: 'rgba(236, 72, 153, 0.8)',
        borderColor: 'rgb(236, 72, 153)',
        borderWidth: 1,
        borderRadius: 4,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: '#cbd5e1' } },
      title: { display: false }
    },
    scales: {
      y: { ticks: { color: '#94a3b8' }, grid: { color: '#334155' } },
      x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
    }
  };

  const topUsers = [
    { rank: 1, name: 'Alex M.', points: 20700, courses: 12, avatar: 'https://i.pravatar.cc/150?u=1' },
    { rank: 2, name: 'Sarah K.', points: 19300, courses: 14, avatar: 'https://i.pravatar.cc/150?u=2' },
    { rank: 3, name: 'David T.', points: 17300, courses: 9, avatar: 'https://i.pravatar.cc/150?u=3' },
    { rank: 4, name: 'Emma W.', points: 17200, courses: 11, avatar: 'https://i.pravatar.cc/150?u=4' },
    { rank: 5, name: 'James L.', points: 13300, courses: 7, avatar: 'https://i.pravatar.cc/150?u=5' },
  ];

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return <Trophy className="text-warning fill-warning" size={24} />;
      case 2: return <Medal className="text-gray-400" size={24} />;
      case 3: return <Award className="text-amber-700" size={24} style={{ color: '#b45309' }} />;
      default: return <span className="font-bold text-muted w-6 text-center">{rank}</span>;
    }
  };

  return (
    <div className="container py-8 flex-col" style={{ display: 'flex' }}>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-primary mb-2">Global Leaderboard</h1>
        <p className="text-secondary max-w-2xl mx-auto">Compete with learners worldwide. Earn points by completing courses, watching videos, and scoring high on quizzes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ display: 'grid' }}>
        <div className="lg:col-span-2 card p-6" style={{ padding: '1.5rem', gridColumn: 'span 2 / span 2' }}>
          <h2 className="text-xl font-bold text-primary mb-6">Top 5 Performers This Month</h2>
          <div style={{ height: '350px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="card p-0 overflow-hidden" style={{ padding: 0 }}>
          <div className="p-4 bg-tertiary border-b border-color" style={{ backgroundColor: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)', padding: '1rem' }}>
            <h2 className="text-lg font-bold text-primary">Current Rankings</h2>
          </div>
          <div className="flex flex-col">
            {topUsers.map((user, idx) => (
              <div 
                key={user.rank} 
                className="flex items-center justify-between p-4 border-b border-color hover-bg"
                style={{ borderBottom: idx < topUsers.length - 1 ? '1px solid var(--border-color)' : 'none', padding: '1rem' }}
              >
                <div className="flex items-center gap-4 flex-row">
                  <div className="w-8 flex justify-center" style={{ width: '2rem', display: 'flex', justifyContent: 'center' }}>
                    {getRankIcon(user.rank)}
                  </div>
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%' }} />
                  <div>
                    <h3 className="font-bold text-primary text-sm">{user.name}</h3>
                    <p className="text-xs text-secondary">{user.courses} courses</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-accent">{user.points.toLocaleString()}</p>
                  <p className="text-xs text-muted">pts</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
