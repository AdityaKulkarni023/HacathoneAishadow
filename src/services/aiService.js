// Simulated AI Service - In production, this would call OpenAI API
class AIService {
  // Simulate API delay
  static delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Generate daily work plan
  static async generateDailyPlan(tasks, meetings, emails) {
    await this.delay(1500); // Simulate API call

    const highPriorityTasks = tasks.filter(task => task.priority === 'High');
    const todayMeetings = meetings.filter(meeting => {
      const meetingDate = new Date(meeting.time);
      const today = new Date();
      return meetingDate.toDateString() === today.toDateString();
    });

    const priorities = [
      {
        id: 1,
        type: 'task',
        title: highPriorityTasks[0]?.title || 'Complete pending high-priority tasks',
        description: 'Focus on urgent bug fixes and client deliverables',
        timeBlock: '9:00 AM - 12:00 PM',
        priority: 'High',
        estimatedTime: '3 hours'
      },
      {
        id: 2,
        type: 'meeting',
        title: todayMeetings[0]?.title || 'Attend scheduled meetings',
        description: 'Client demo and team sync meetings',
        timeBlock: '2:00 PM - 3:00 PM',
        priority: 'High',
        estimatedTime: '1 hour'
      },
      {
        id: 3,
        type: 'communication',
        title: 'Handle urgent communications',
        description: 'Respond to pending emails and messages',
        timeBlock: '3:30 PM - 4:30 PM',
        priority: 'Medium',
        estimatedTime: '1 hour'
      }
    ];

    const insights = [
      'You have 2 high-priority items that need immediate attention',
      'Block 3 hours in the morning for focused development work',
      'Prepare for client demo - gather latest progress screenshots'
    ];

    return { priorities, insights };
  }

  // Generate meeting prep notes
  static async generateMeetingPrep(meeting, relatedTasks, relatedEmails) {
    await this.delay(1200);

    const summary = `Meeting: ${meeting.title}
    
Key Context:
• This is a high-priority client meeting to showcase current progress
• Related to ${relatedTasks.length} active tasks including frontend bug fixes
• Client has been asking for timeline updates via email
• Demo will focus on mobile responsiveness improvements`;

    const talkingPoints = [
      'Demo the completed mobile responsiveness fixes',
      'Present updated project timeline with realistic milestones',
      'Address client feedback from previous sessions',
      'Discuss any potential blockers or resource needs'
    ];

    const relatedContent = [
      'Frontend Bug Fix #234 - Now completed and ready for demo',
      'API Documentation - In progress, 70% complete',
      'Client email thread - Requesting status updates and timeline'
    ];

    return { summary, talkingPoints, relatedContent };
  }

  // Generate reply suggestions
  static async generateReplySuggestion(message, context) {
    await this.delay(800);

    const suggestions = {
      'API Delay Query': {
        tone: 'professional',
        reply: `Hi Rahul,

Thanks for following up. The API integration is currently 85% complete. We encountered a minor delay due to authentication protocol changes, but I expect to have it fully ready by tomorrow morning.

I'll send you a detailed update by end of day today with the exact timeline for client communication.

Best regards,
John`
      },
      'Bug Fix Confirmation': {
        tone: 'confident',
        reply: `Hi Sarah,

Yes, the mobile responsiveness bug fix has been completed and thoroughly tested across all major devices. The changes are deployed to staging and ready for the client demo.

Key improvements:
• Fixed layout issues on mobile screens
• Optimized touch interactions
• Enhanced loading performance

Ready to showcase this in today's client meeting!

Best,
John`
      },
      'Database Connection Issue': {
        tone: 'helpful',
        reply: `Hey Alex,

I can help with the timeout errors. This usually happens due to connection pool exhaustion or network latency.

Quick fixes to try:
1. Increase connection timeout in config
2. Check if connection pool size needs adjustment
3. Verify network connectivity to DB server

Can you share the specific error message? I can jump on a quick call if needed.

John`
      }
    };

    // Find best matching suggestion
    const bestMatch = Object.keys(suggestions).find(key => 
      message.subject?.includes(key) || message.content?.includes(key.toLowerCase())
    );

    if (bestMatch) {
      return suggestions[bestMatch];
    }

    // Default suggestion
    return {
      tone: 'professional',
      reply: `Hi there,

Thank you for reaching out. I'll look into this and get back to you with a detailed response shortly.

Best regards,
John`
    };
  }

  // Analyze productivity insights
  static async getProductivityInsights(tasks, meetings, emails) {
    await this.delay(1000);

    const completedTasks = tasks.filter(task => task.status === 'Done').length;
    const totalTasks = tasks.length;
    const unreadEmails = emails.filter(email => !email.read).length;
    const todayMeetings = meetings.filter(meeting => {
      const meetingDate = new Date(meeting.time);
      const today = new Date();
      return meetingDate.toDateString() === today.toDateString();
    }).length;

    return {
      taskCompletion: Math.round((completedTasks / totalTasks) * 100),
      pendingEmails: unreadEmails,
      todayMeetings: todayMeetings,
      focusTime: '4.5 hours',
      suggestions: [
        'Block morning hours for deep work',
        'Batch process emails at specific times',
        'Prepare meeting agendas in advance'
      ]
    };
  }
}

export default AIService;