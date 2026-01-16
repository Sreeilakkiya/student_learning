const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory user store for testing (when MongoDB is unavailable)
const mockUsers = new Map();

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
    process.env.JWT_SECRET || 'test_secret',
    { expiresIn: '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Name, email, and password are required' });
    }

    // Check if user already exists in mock store
    if (mockUsers.has(email)) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Try to use real database if available
    try {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'Email already registered' });
      }

      const user = new User({
        name,
        email,
        password,
        role: role || 'student',
      });

      await user.save();
      const token = generateToken(user);

      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (dbError) {
      // Fall back to mock storage
      const hashedPassword = await bcrypt.hash(password, 10);
      const mockUser = {
        id: 'mock_' + Math.random().toString(36).substr(2, 9),
        name,
        email,
        password: hashedPassword,
        role: role || 'student',
      };

      mockUsers.set(email, mockUser);

      const token = generateToken(mockUser);
      return res.status(201).json({
        message: 'User registered successfully (mock mode)',
        token,
        user: {
          id: mockUser.id,
          name: mockUser.name,
          email: mockUser.email,
          role: mockUser.role,
        },
      });
    }
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    // Try real database first
    try {
      const user = await User.findOne({ email });
      if (!user || !user.isActive) {
        return res
          .status(401)
          .json({ message: 'Invalid email or password' });
      }

      const isPasswordValid = await user.matchPassword(password);
      if (!isPasswordValid) {
        return res
          .status(401)
          .json({ message: 'Invalid email or password' });
      }

      const token = generateToken(user);

      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (dbError) {
      // Fall back to mock storage
      if (!mockUsers.has(email)) {
        return res
          .status(401)
          .json({ message: 'Invalid email or password' });
      }

      const mockUser = mockUsers.get(email);
      const isPasswordValid = await bcrypt.compare(password, mockUser.password);

      if (!isPasswordValid) {
        return res
          .status(401)
          .json({ message: 'Invalid email or password' });
      }

      const token = generateToken(mockUser);

      return res.json({
        message: 'Login successful (mock mode)',
        token,
        user: {
          id: mockUser.id,
          name: mockUser.name,
          email: mockUser.email,
          role: mockUser.role,
        },
      });
    }
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch profile', error: err.message });
  }
};
