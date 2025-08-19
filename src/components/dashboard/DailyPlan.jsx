import React from 'react';
import { motion } from 'framer-motion';
import { ClockIcon, CheckIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const DailyPlan = ({ plan, expanded = false }) => {
  if (!plan) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4 w-1/3"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'task':
        return '📝';
      case 'meeting':
        return '🤝';
      case 'communication':
        return '💬';
      default:
        return '📋';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <span className="mr-3">🎯</span>
          Today's Smart Plan
        </h2>
        <div className="flex items-center text-sm text-gray-500">
          <ClockIcon className="w-4 h-4 mr-1" />
          Last updated: just now
        </div>
      </div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-50 rounded-lg p-4 mb-6"
      >
        <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
          <span className="mr-2">💡</span>
          AI Insights
        </h3>
        <ul className="text-sm text-blue-800 space-y-1">
          {plan.insights.map((insight, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start"
            >
              <CheckIcon className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
              {insight}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Priority Tasks */}
      <div className="space-y-4">
        {plan.priorities.map((priority, index) => (
          <motion.div
            key={priority.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <span className="text-lg mr-2">{getTypeIcon(priority.type)}</span>
                  <h3 className="font-semibold text-gray-900">{priority.title}</h3>
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(priority.priority)}`}>
                    {priority.priority}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{priority.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    {priority.timeBlock}
                  </div>
                  <div className="flex items-center">
                    <span className="mr-1">⏱️</span>
                    {priority.estimatedTime}
                  </div>
                </div>
              </div>
              
              {expanded && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="ml-4 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                >
                  Mark Complete
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Time Blocks Visualization */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-4 bg-gray-50 rounded-lg"
        >
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">📅</span>
            Time Block Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plan.priorities.map((priority, index) => (
              <div key={priority.id} className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${priority.priority === 'High' ? 'bg-red-500' : priority.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                <div>
                  <div className="font-medium text-sm">{priority.timeBlock}</div>
                  <div className="text-xs text-gray-600">{priority.title}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DailyPlan;