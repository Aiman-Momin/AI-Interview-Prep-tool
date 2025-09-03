'use client';

import React from 'react';
import { Progress } from '@/types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Award, Target, BookOpen } from 'lucide-react';

interface StatisticsProps {
  progress: Progress;
}

const Statistics: React.FC<StatisticsProps> = ({ progress }) => {
  const categoryData = Object.entries(progress.categoryStats).map(([category, stats]) => ({
    category,
    answers: stats.count,
    averageScore: stats.averageScore
  }));

  const scoreData = progress.recentScores.map((score, index) => ({
    attempt: index + 1,
    score
  }));

  const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const getOverallPerformance = () => {
    if (progress.averageScore >= 90) return { label: 'Excellent', color: 'text-green-600', icon: Award };
    if (progress.averageScore >= 80) return { label: 'Good', color: 'text-blue-600', icon: TrendingUp };
    if (progress.averageScore >= 70) return { label: 'Improving', color: 'text-yellow-600', icon: Target };
    return { label: 'Needs Work', color: 'text-red-600', icon: BookOpen };
  };

  const performance = getOverallPerformance();
  const Icon = performance.icon;

  if (progress.totalAnswers === 0) {
    return (
      <div className="text-center py-12">
        <BarChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No data yet</h3>
        <p className="text-gray-600">Start practicing to see your statistics here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-3xl font-bold text-primary mb-1">
            {progress.totalAnswers}
          </div>
          <div className="text-sm text-gray-600">Total Answers</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-1">
            {progress.averageScore}
          </div>
          <div className="text-sm text-gray-600">Average Score</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <div className={`flex items-center justify-center gap-2 ${performance.color}`}>
            <Icon className="w-6 h-6" />
            <span className="text-lg font-semibold">{performance.label}</span>
          </div>
          <div className="text-sm text-gray-600 mt-1">Overall Performance</div>
        </div>
      </div>

      {/* Recent Performance Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Performance</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scoreData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="attempt" 
                label={{ value: 'Recent Attempts', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                domain={[0, 100]}
                label={{ value: 'Score', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value) => [`${value}`, 'Score']}
                labelFormatter={(label) => `Attempt ${label}`}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#0ea5e9" 
                strokeWidth={2}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Performance</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="category" 
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value, name) => [
                  name === 'averageScore' ? `${value}` : value,
                  name === 'averageScore' ? 'Average Score' : 'Answers'
                ]}
              />
              <Bar dataKey="averageScore" fill="#0ea5e9" name="averageScore" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Distribution */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Answer Distribution by Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, answers }) => `${category}: ${answers}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="answers"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}`, 'Answers']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Statistics;