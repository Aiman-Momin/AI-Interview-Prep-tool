'use client';

import React, { useState, useEffect } from 'react';
import { Question, Answer, TabType } from '@/types';
import questionsData from '@/data/questions.json';
import { analyzeAnswer, getScoreLabel } from '@/utils/feedback';
import { saveAnswer, getStoredAnswers, getProgress, clearStoredAnswers } from '@/utils/storage';
import Sidebar from '@/components/interview-prep/Sidebar';
import QuestionCard from '@/components/interview-prep/QuestionCard';
import AnswerInput from '@/components/interview-prep/AnswerInput';
import FeedbackDisplay from '@/components/interview-prep/FeedbackDisplay';
import History from '@/components/interview-prep/History';
import Statistics from '@/components/interview-prep/Statistics';
import { RefreshCw, Trash2, Eye } from 'lucide-react';

const InterviewPrepApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('practice');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [progress, setProgress] = useState(getProgress());
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewingAnswer, setViewingAnswer] = useState<Answer | null>(null);
  const [isClient, setIsClient] = useState(false);

  const questions = questionsData.questions as Question[];
  const categories = ['All', ...Array.from(new Set(questions.map(q => q.category)))];

  useEffect(() => {
    setIsClient(true);
    loadRandomQuestion();
    const storedAnswers = getStoredAnswers();
    setAnswers(storedAnswers);
    setProgress(getProgress());
  }, []);

  const loadRandomQuestion = (category?: string) => {
    const filteredQuestions = category && category !== 'All' 
      ? questions.filter(q => q.category === category)
      : questions;
    
    const randomIndex = Math.floor(Math.random() * filteredQuestions.length);
    setCurrentQuestion(filteredQuestions[randomIndex]);
    setUserAnswer('');
    setFeedback(null);
    setViewingAnswer(null);
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion || !userAnswer.trim()) return;

    const feedbackResult = analyzeAnswer(userAnswer);
    setFeedback(feedbackResult);

    const newAnswer: Answer = {
      id: Date.now().toString(),
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      category: currentQuestion.category,
      answer: userAnswer,
      timestamp: new Date(),
      feedback: feedbackResult
    };

    saveAnswer(newAnswer);
    const updatedAnswers = getStoredAnswers();
    setAnswers(updatedAnswers);
    setProgress(getProgress());
  };

  const handleNewQuestion = () => {
    loadRandomQuestion(selectedCategory);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    loadRandomQuestion(category);
  };

  const handleViewAnswer = (answer: Answer) => {
    setViewingAnswer(answer);
    setActiveTab('practice');
  };

  const handleDeleteAnswer = (id: string) => {
    const updatedAnswers = answers.filter(a => a.id !== id);
    setAnswers(updatedAnswers);
    if (isClient) {
      localStorage.setItem('interview_prep_answers', JSON.stringify(updatedAnswers));
    }
    setProgress(getProgress());
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all answers? This action cannot be undone.')) {
      clearStoredAnswers();
      setAnswers([]);
      setProgress(getProgress());
    }
  };

  const renderPracticeTab = () => {
    if (viewingAnswer) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Answer Review</h2>
            <button
              onClick={() => {
                setViewingAnswer(null);
                loadRandomQuestion();
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              New Question
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-500">#{viewingAnswer.questionId}</span>
              <span className="ml-2 px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {viewingAnswer.category}
              </span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {viewingAnswer.question}
            </h3>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Your Answer:</h4>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-900 whitespace-pre-wrap">{viewingAnswer.answer}</p>
              </div>
            </div>
            
            <div className="text-sm text-gray-500">
              Answered on {new Date(viewingAnswer.timestamp).toLocaleDateString()}
            </div>
          </div>
          
          <FeedbackDisplay feedback={viewingAnswer.feedback} />
        </div>
      );
    }

    if (!currentQuestion) {
      return <div>Loading question...</div>;
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Practice</h2>
          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
        
        <QuestionCard 
          question={currentQuestion} 
          onNewQuestion={handleNewQuestion}
        />
        
        {!feedback ? (
          <AnswerInput
            value={userAnswer}
            onChange={setUserAnswer}
            onSubmit={handleSubmitAnswer}
            isRecording={isRecording}
            onToggleRecording={() => setIsRecording(!isRecording)}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Feedback</h3>
              <button
                onClick={handleNewQuestion}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Try Another Question
              </button>
            </div>
            
            <FeedbackDisplay feedback={feedback} />
          </div>
        )}
      </div>
    );
  };

  const renderHistoryTab = () => {
    const sortedAnswers = [...answers].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">History</h2>
          {answers.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          )}
        </div>
        
        <History 
          answers={sortedAnswers}
          onViewAnswer={handleViewAnswer}
          onDeleteAnswer={handleDeleteAnswer}
        />
      </div>
    );
  };

  const renderStatsTab = () => {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Statistics</h2>
        <Statistics progress={progress} />
      </div>
    );
  };

  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Interview Prep App...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-6xl mx-auto">
          {activeTab === 'practice' && renderPracticeTab()}
          {activeTab === 'history' && renderHistoryTab()}
          {activeTab === 'stats' && renderStatsTab()}
        </div>
      </main>
    </div>
  );
};

export default InterviewPrepApp;