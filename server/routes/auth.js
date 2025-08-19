const express = require('express');
const router = express.Router();

// Mock user database
const users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@company.com',
    password: 'demo123', // In production, this would be hashed
    role: 'Senior Developer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    department: 'Engineering'
  }
];

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid credentials' 
      });
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      user: userWithoutPassword,
      token: 'mock-jwt-token-' + user.id
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

// Verify token endpoint
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token || !token.startsWith('mock-jwt-token-')) {
    return res.status(401).json({ success: false, error: 'Invalid token' });
  }

  const userId = token.replace('mock-jwt-token-', '');
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(401).json({ success: false, error: 'User not found' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ success: true, user: userWithoutPassword });
});

module.exports = router;