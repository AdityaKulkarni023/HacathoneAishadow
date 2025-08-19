import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { 
  CalendarIcon, 
  ClockIcon, 
  UserGroupIcon,
  DocumentTextIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import AIService from '@/services/aiService';
import LoadingSpinner from '../common/LoadingSpinner';

const MeetingPrep = ({ meetings, tasks, emails, selectedMeeting, onSelectMeeting }) => {
  const [prepData, setPrepData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedMeeting) {
      generatePrepNotes(selectedMeeting);
    }
  }, [selectedMeeting]);

  const generatePrepNotes = async (meeting) => {
    setLoading(true);
    try {
      const relatedTasks = tasks.filter(task => 
        meeting.relatedTasks?.includes(task.id)
      );
      const relatedEmails = emails.filter(email => 
        meeting.relatedEmails?.includes(email.id)
      );

      const prep = await AIService.generateMeetingPrep(meeting, relatedTasks, relatedEmails);
      setPrepData(prep);
    } catch (error) {
      console.error('Error generating prep notes:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Meetings List */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <CalendarIcon className="w-6 h-6 mr-2" />
            Upcoming Meetings
          </h2>
          
          <div className="space-y-3">
            {meetings.map((meeting, index) => (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onSelectMeeting(meeting)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  selectedMeeting?.id === meeting.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-blue-25'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {meeting.title}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <ClockIcon className="w-4 h-4 mr-1" />
                      {format(parseISO(meeting.time), 'MMM dd, HH:mm')}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <UserGroupIcon className="w-4 h-4 mr-1" />
                      {meeting.attendees.length} attendees
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    meeting.priority === 'High' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {meeting.priority}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Meeting Prep Details */}
      <div className="lg:col-span-2">
        <AnimatePresence mode="wait">
          {!selectedMeeting ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-xl shadow-lg p-12 text-center"
            >
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">
                Select a Meeting
              </h3>
              <p className="text-gray-500">
                Choose a meeting to view AI-generated preparation notes and insights.
              </p>
            </motion.div>
          ) : loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-xl shadow-lg p-12"
            >
              <LoadingSpinner />
              <div className="text-center mt-4">
                <p className="text-gray-600">Generating meeting prep notes...</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              {/* Meeting Header */}
              <div className="border-b border-gray-200 pb-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedMeeting.title}
                </h2>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    {format(parseISO(selectedMeeting.time), 'EEEE, MMMM dd, yyyy - HH:mm')}
                  </div>
                  <div className="flex items-center">
                    <span className="mr-1">⏱️</span>
                    {selectedMeeting.duration} minutes
                  </div>
                </div>
              </div>

              {prepData && (
                <div className="space-y-6">
                  {/* AI Summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6"
                  >
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <DocumentTextIcon className="w-5 h-5 mr-2" />
                      AI Context Summary
                    </h3>
                    <div className="text-gray-700 whitespace-pre-line">
                      {prepData.summary}
                    </div>
                  </motion.div>

                  {/* Talking Points */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-green-50 rounded-lg p-6"
                  >
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <LightBulbIcon className="w-5 h-5 mr-2" />
                      Suggested Talking Points
                    </h3>
                    <ul className="space-y-2">
                      {prepData.talkingPoints.map((point, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          className="flex items-start text-gray-700"
                        >
                          <span className="w-5 h-5 bg-green-200 text-green-800 rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                            {index + 1}
                          </span>
                          {point}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>

                  {/* Related Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-yellow-50 rounded-lg p-6"
                  >
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <span className="mr-2">🔗</span>
                      Related Content
                    </h3>
                    <ul className="space-y-2">
                      {prepData.relatedContent.map((content, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + index * 0.1 }}
                          className="flex items-start text-gray-700"
                        >
                          <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 mt-2"></span>
                          {content}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MeetingPrep;