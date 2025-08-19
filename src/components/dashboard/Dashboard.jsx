import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import AIService from '@/services/aiService';
import DailyPlan from './DailyPlan';
import MeetingPrep from './MeetingPrep';
import QuickReplies from './QuickReplies';
import DataStreams from './DataStreams';
import Header from '../common/Header';
import LoadingSpinner from '../common/LoadingSpinner';

// Import dummy data
import tasksData from '@/data/tasks.json';
import emailsData from '@/data/emails.json';
import meetingsData from '@/data/meetings.json';
import messagesData from '@/data/messages.json';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [dailyPlan, setDailyPlan] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeDashboard = async () => {
      try {
        // Generate daily plan on component mount
        const plan = await AIService.generateDailyPlan(
          tasksData.tasks,
          meetingsData.meetings,
          emailsData.emails
        );
        setDailyPlan(plan);
      } catch (error) {
        console.error('Error initializing dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeDashboard();
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'plan', label: 'Daily Plan', icon: '📋' },
    { id: 'meetings', label: 'Meetings', icon: '🤝' },
    { id: 'replies', label: 'Quick Replies', icon: '💬' }
  ];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Good morning, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600">
            Your AI assistant has prepared today's work plan and insights.
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto">
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <DailyPlan plan={dailyPlan} />
                </div>
                <div>
                  <DataStreams
                    tasks={tasksData.tasks}
                    emails={emailsData.emails}
                    meetings={meetingsData.meetings}
                    messages={messagesData.messages}
                  />
                </div>
              </div>
            )}
            
            {activeTab === 'plan' && (
              <DailyPlan plan={dailyPlan} expanded={true} />
            )}
            
            {activeTab === 'meetings' && (
              <MeetingPrep
                meetings={meetingsData.meetings}
                tasks={tasksData.tasks}
                emails={emailsData.emails}
                selectedMeeting={selectedMeeting}
                onSelectMeeting={setSelectedMeeting}
              />
            )}
            
            {activeTab === 'replies' && (
              <QuickReplies
                emails={emailsData.emails}
                messages={messagesData.messages}
                selectedMessage={selectedMessage}
                onSelectMessage={setSelectedMessage}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;