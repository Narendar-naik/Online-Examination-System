import React, { useState, useEffect } from 'react';
import { Plus, Users, BookOpen, BarChart3, Settings } from 'lucide-react';
import { Exam, Question, User } from '../../types';
import { examService } from '../../services/examService';
import { ExamCard } from './ExamCard';
import { CreateExamModal } from '../Exam/CreateExamModal';

interface TeacherDashboardProps {
  user: User;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user }) => {
  const [exams, setExams] = useState<Exam[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [examData, questionData] = await Promise.all([
          examService.getExams(),
          examService.getQuestions()
        ]);
        setExams(examData);
        setQuestions(questionData);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCreateExam = async (examData: Omit<Exam, 'id'>) => {
    try {
      const newExam = await examService.createExam(examData);
      setExams(prev => [...prev, newExam]);
      setShowCreateModal(false);
    } catch (error) {
      console.error('Error creating exam:', error);
    }
  };

  const stats = [
    { icon: BookOpen, label: 'Total Exams', value: exams.length, color: 'blue' },
    { icon: Users, label: 'Active Students', value: 156, color: 'green' },
    { icon: BarChart3, label: 'Avg. Score', value: '82%', color: 'purple' },
    { icon: Settings, label: 'Questions', value: questions.length, color: 'orange' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Teacher Dashboard
          </h1>
          <p className="text-gray-600">Manage your exams and track student progress</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>Create Exam</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg bg-${stat.color}-100 mr-4`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Your Exams</h2>
        
        {exams.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">No exams created yet</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Create your first exam
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                userRole="teacher"
              />
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <CreateExamModal
          questions={questions}
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateExam}
        />
      )}
    </div>
  );
};