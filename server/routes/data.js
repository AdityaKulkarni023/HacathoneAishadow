const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Helper function to read JSON data
const readJsonFile = (filename) => {
  try {
    const filePath = path.join(__dirname, '../../src/data', filename);
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return null;
  }
};

// Get all tasks
router.get('/tasks', (req, res) => {
  const data = readJsonFile('tasks.json');
  if (!data) {
    return res.status(500).json({ error: 'Failed to load tasks' });
  }
  res.json(data);
});

// Get all emails
router.get('/emails', (req, res) => {
  const data = readJsonFile('emails.json');
  if (!data) {
    return res.status(500).json({ error: 'Failed to load emails' });
  }
  res.json(data);
});

// Get all meetings
router.get('/meetings', (req, res) => {
  const data = readJsonFile('meetings.json');
  if (!data) {
    return res.status(500).json({ error: 'Failed to load meetings' });
  }
  res.json(data);
});

// Get all messages
router.get('/messages', (req, res) => {
  const data = readJsonFile('messages.json');
  if (!data) {
    return res.status(500).json({ error: 'Failed to load messages' });
  }
  res.json(data);
});

// Get all data at once
router.get('/all', (req, res) => {
  const tasks = readJsonFile('tasks.json');
  const emails = readJsonFile('emails.json');
  const meetings = readJsonFile('meetings.json');
  const messages = readJsonFile('messages.json');

  if (!tasks || !emails || !meetings || !messages) {
    return res.status(500).json({ error: 'Failed to load data' });
  }

  res.json({
    tasks: tasks.tasks,
    emails: emails.emails,
    meetings: meetings.meetings,
    messages: messages.messages
  });
});

module.exports = router;