import React from 'react';
import { motion } from 'framer-motion';
import { format, isToday, parseISO } from 'date-fns';
import { 
  InboxIcon, 
  ClockIcon, 
  CheckCircleIcon,
  ExclamationCircleIcon 
} from '@heroicons/react/24/outline';

const DataStreams = ({ tasks, emails, meetings, messages }) => {
  const todayMeetings = meetings.filter(meeting => 
    isToday(parseISO(meeting.time))
  );
  
  const unreadEmails = emails.filter(email => !email.read);
  const urgentMessages = messages.filter(msg => msg.urgent);
  const highPriorityTasks = tasks.filter(task => task.priority === 'High');

  const stats = [
    {
      title: 'Unread Emails',
      count: unreadEmails.length,
      icon: InboxIcon,
      color: 'bg-blue-500',
      items: unreadEmails.slice(0, 3)
    },
    {
      title: 'Today\'s Meetings',
      count: todayMeetings.length,
      icon: ClockIcon,
      color: 'bg-purple-500',
      items: todayMeetings
    },
    {
      title: 'Urgent Messages',
      count: urgentMessages.length,
      icon: ExclamationCircleIcon,
      color: 'bg-red-500',
      items: urgentMessages
    },
    {
      title: 'High Priority Tasks',
      count: highPriorityTasks.length,
      icon: CheckCircleIcon,
      color: 'bg-green-500',
      items: highPriorityTasks
    }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-gray-900 flex items-center">
        <span className="mr-2">📡</span>
        Data Streams
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="w-5 h-5 text-gray-600" />
              <div className={`w-2 h-2 rounded-full ${stat.color}`}></div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.count}
            </div>
            <div className="text-xs text-gray-600">{stat.title}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">🔄</span>
          Recent Activity
        </h3>
        
        <div className="space-y-3">
          {/* Recent Emails */}
          {unreadEmails.slice(0, 2).map((email, index) => (
            <motion.div
              key={email.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {email.fromName}
                </div>
                <div className="text-xs text-gray-600 truncate">
                  {email.subject}
                </div>
                <div className="text-xs text-gray-400">
                  {format(parseISO(email.timestamp), 'HH:mm')}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Upcoming Meetings */}
          {todayMeetings.slice(0, 2).map((meeting, index) => (
            <motion.div
              key={meeting.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + 2) * 0.1 }}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {meeting.title}
                </div>
                <div className="text-xs text-gray-600">
                  {format(parseISO(meeting.time), 'HH:mm')} - {meeting.duration}min
                </div>
              </div>
            </motion.div>
          ))}

          {/* Urgent Messages */}
          {urgentMessages.slice(0, 1).map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: (index + 4) * 0.1 }}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50"
            >
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900 truncate">
                  {message.from} ({message.platform})
                </div>
                <div className="text-xs text-gray-600 truncate">
                  {message.content}
                </div>
                <div className="text-xs text-red-600 font-medium">
                  Urgent
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataStreams;