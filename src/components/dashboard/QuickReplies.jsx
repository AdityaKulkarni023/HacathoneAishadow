import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { 
  InboxIcon, 
  ChatBubbleLeftRightIcon,
  ClipboardDocumentIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import AIService from '@/services/aiService';
import LoadingSpinner from '../common/LoadingSpinner';

const QuickReplies = ({ emails, messages, selectedMessage, onSelectMessage }) => {
  const [replyData, setReplyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const allMessages = [
    ...emails.map(email => ({ ...email, type: 'email' })),
    ...messages.map(msg => ({ ...msg, type: 'message' }))
  ].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  useEffect(() => {
    if (selectedMessage) {
      generateReply(selectedMessage);
    }
  }, [selectedMessage]);

  const generateReply = async (message) => {
    setLoading(true);
    try {
      const reply = await AIService.generateReplySuggestion(message);
      setReplyData(reply);
    } catch (error) {
      console.error('Error generating reply:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(selectedMessage.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getMessageIcon = (message) => {
    if (message.type === 'email') {
      return <InboxIcon className="w-5 h-5" />;
    }
    return <ChatBubbleLeftRightIcon className="w-5 h-5" />;
  };

  const getMessagePreview = (message) => {
    if (message.type === 'email') {
      return message.subject;
    }
    return message.content.substring(0, 50) + '...';
  };

  const getPriorityColor = (message) => {
    if (message.urgent || message.priority === 'High') {
      return 'border-red-300 bg-red-50';
    }
    if (message.priority === 'Medium') {
      return 'border-yellow-300 bg-yellow-50';
    }
    return 'border-gray-200 hover:border-blue-300';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Messages List */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <ChatBubbleLeftRightIcon className="w-6 h-6 mr-2" />
            Messages & Emails
          </h2>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {allMessages.map((message, index) => (
              <motion.div
                key={`${message.type}-${message.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onSelectMessage(message)}
                className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  selectedMessage?.id === message.id && selectedMessage?.type === message.type
                    ? 'border-blue-500 bg-blue-50'
                    : getPriorityColor(message)
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center mb-2">
                      {getMessageIcon(message)}
                      <span className="ml-2 text-sm font-medium text-gray-600">
                        {message.type === 'email' ? 'Email' : message.platform}
                      </span>
                      {(message.urgent || message.priority === 'High') && (
                        <span className="ml-2 px-1.5 py-0.5 bg-red-100 text-red-800 text-xs rounded-full">
                          Urgent
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1 truncate">
                      {message.type === 'email' ? message.fromName : message.from}
                    </h3>
                    <p className="text-sm text-gray-600 truncate">
                      {getMessagePreview(message)}
                    </p>
                    <div className="text-xs text-gray-400 mt-1">
                      {format(parseISO(message.timestamp), 'MMM dd, HH:mm')}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Reply Generation */}
      <div className="lg:col-span-2">
        <AnimatePresence mode="wait">
          {!selectedMessage ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-xl shadow-lg p-12 text-center"
            >
              <SparklesIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">
                Select a Message
              </h3>
              <p className="text-gray-500">
                Choose an email or message to generate an AI-powered reply suggestion.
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
                <p className="text-gray-600">Generating smart reply...</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Original Message */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                  {getMessageIcon(selectedMessage)}
                  <span className="ml-2">Original Message</span>
                  <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {selectedMessage.type}
                  </span>
                </h3>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">
                      {selectedMessage.type === 'email' ? selectedMessage.fromName : selectedMessage.from}
                    </div>
                    <div className="text-sm text-gray-500">
                      {format(parseISO(selectedMessage.timestamp), 'MMM dd, yyyy HH:mm')}
                    </div>
                  </div>
                  
                  {selectedMessage.type === 'email' && (
                    <div className="font-medium text-gray-800 mb-2">
                      {selectedMessage.subject}
                    </div>
                  )}
                  
                  <div className="text-gray-700">
                    {selectedMessage.type === 'email' ? selectedMessage.content : selectedMessage.content}
                  </div>
                </div>
              </div>

              {/* AI Reply Suggestion */}
              {replyData && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 flex items-center">
                      <SparklesIcon className="w-5 h-5 mr-2 text-blue-500" />
                      AI-Generated Reply
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        replyData.tone === 'professional' ? 'bg-blue-100 text-blue-800' :
                        replyData.tone === 'confident' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {replyData.tone}
                      </span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-4">
                    <div className="whitespace-pre-line text-gray-800">
                      {replyData.reply}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => copyToClipboard(replyData.reply)}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <ClipboardDocumentIcon className="w-4 h-4 mr-2" />
                      {copiedId === selectedMessage.id ? 'Copied!' : 'Copy Reply'}
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <SparklesIcon className="w-4 h-4 mr-2" />
                      Regenerate
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default QuickReplies;