import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { LoginForm } from './components/Auth/LoginForm';
import { Header } from './components/Layout/Header';
import { StudentDashboard } from './components/Dashboard/StudentDashboard';
import { TeacherDashboard } from './components/Dashboard/TeacherDashboard';
import { ExamInterface } from './components/Exam/ExamInterface';
import { ExamResults } from './components/Results/ExamResults';
import { Exam, ExamResult } from './types';

type AppState = 'dashboard' | 'exam' | 'results';

function App() {
  const { user, login, logout, loading } = useAuth();
  const [appState, setAppState] = useState<AppState>('dashboard');
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);

  const handleStartExam = (exam: Exam) => {
    setCurrentExam(exam);
    setAppState('exam');
  };

  const handleExamComplete = (result: ExamResult) => {
    setExamResult(result);
    setAppState('results');
  };

  const handleReturnToDashboard = () => {
    setAppState('dashboard');
    setCurrentExam(null);
    setExamResult(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {appState === 'dashboard' && <Header user={user} onLogout={logout} />}
      
      {appState === 'dashboard' && (
        user.role === 'student' ? (
          <StudentDashboard user={user} onStartExam={handleStartExam} />
        ) : (
          <TeacherDashboard user={user} />
        )
      )}

      {appState === 'exam' && currentExam && (
        <ExamInterface
          exam={currentExam}
          user={user}
          onComplete={handleExamComplete}
          onExit={handleReturnToDashboard}
        />
      )}

      {appState === 'results' && examResult && (
        <ExamResults
          result={examResult}
          onReturnToDashboard={handleReturnToDashboard}
        />
      )}
    </div>
  );
}

export default App;