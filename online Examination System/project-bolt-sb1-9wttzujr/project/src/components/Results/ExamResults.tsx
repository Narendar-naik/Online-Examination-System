import React from 'react';
import { Award, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { ExamResult } from '../../types';

interface ExamResultsProps {
  result: ExamResult;
  onReturnToDashboard: () => void;
}

export const ExamResults: React.FC<ExamResultsProps> = ({ result, onReturnToDashboard }) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    if (percentage >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 80) return 'Good';
    if (percentage >= 70) return 'Satisfactory';
    if (percentage >= 60) return 'Needs Improvement';
    return 'Poor';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <div className="text-center">
              <Award className="h-16 w-16 mx-auto mb-4 opacity-90" />
              <h1 className="text-3xl font-bold mb-2">Exam Completed!</h1>
              <p className="text-blue-100">Here are your results</p>
            </div>
          </div>

          {/* Results Summary */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className={`text-4xl font-bold mb-2 ${getGradeColor(result.percentage)}`}>
                  {result.percentage}%
                </div>
                <p className="text-gray-600 font-medium">{getGradeLabel(result.percentage)}</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="text-2xl font-bold text-gray-900 mb-2">
                  {result.score}/{result.totalPoints}
                </div>
                <p className="text-gray-600">Points Scored</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-5 w-5 text-gray-600 mr-2" />
                  <span className="text-2xl font-bold text-gray-900">
                    {formatTime(result.timeSpent)}
                  </span>
                </div>
                <p className="text-gray-600">Time Spent</p>
              </div>
            </div>

            {/* Question Review */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Question Review</h2>
              <div className="space-y-4">
                {Object.entries(result.answers).map(([questionId, userAnswer], index) => {
                  const isCorrect = userAnswer === result.correctAnswers[questionId];
                  
                  return (
                    <div key={questionId} className={`border rounded-lg p-6 ${
                      isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-medium text-gray-900">
                          Question {index + 1}
                        </h3>
                        {isCorrect ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-700">
                          <span className="font-medium">Your answer:</span> {userAnswer.toString()}
                        </p>
                        {!isCorrect && (
                          <p className="text-gray-700">
                            <span className="font-medium">Correct answer:</span> {result.correctAnswers[questionId].toString()}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={onReturnToDashboard}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Return to Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};