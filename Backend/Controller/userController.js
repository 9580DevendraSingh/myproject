const Practice = require('../Model/Practice');

// Signup
const submitPractice = async (req, res) => {
  try {
    const { username, email, password, confirm_password } = req.body;

    
    // Check if passwords match
    if (password !== confirm_password) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    // Check if user exists
    const existingUser = await Practice.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Practice.create({ username, email, password: hashedPassword, confirm_password: hashedPassword });
    res.status(201).json({
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      message: 'User created successfully'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await Practice.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // if (user.password !== password) {
    //   return res.status(401).json({ error: 'Invalid password' });
    // } 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid password' });
    }


    res.status(200).json({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      message: 'Login successful'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { submitPractice, loginUser };