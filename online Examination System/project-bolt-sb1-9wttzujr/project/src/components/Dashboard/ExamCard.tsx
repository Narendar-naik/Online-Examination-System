import React from 'react';
import { Clock, Users, Award, Play, Edit, BarChart3 } from 'lucide-react';
import { Exam } from '../../types';

interface ExamCardProps {
  exam: Exam;
  onStart?: () => void;
  userRole: 'student' | 'teacher';
}

export const ExamCard: React.FC<ExamCardProps> = ({ exam, onStart, userRole }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:border-blue-200">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{exam.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          exam.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {exam.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exam.description}</p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-500">
          <Clock className="h-4 w-4 mr-2" />
          <span>{exam.duration} minutes</span>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Award className="h-4 w-4 mr-2" />
          <span>{exam.totalPoints} points</span>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Users className="h-4 w-4 mr-2" />
          <span>{exam.questions.length} questions</span>
        </div>
      </div>

      {userRole === 'student' ? (
        <button
          onClick={onStart}
          className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Play className="h-4 w-4" />
          <span>Start Exam</span>
        </button>
      ) : (
        <div className="flex space-x-2">
          <button className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            <Edit className="h-4 w-4" />
            <span>Edit</span>
          </button>
          <button className="flex-1 flex items-center justify-center space-x-2 bg-blue-100 text-blue-700 py-2 rounded-lg hover:bg-blue-200 transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span>Results</span>
          </button>
        </div>
      )}
    </div>
  );
};