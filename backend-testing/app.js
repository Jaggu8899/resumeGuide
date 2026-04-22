const express = require('express');
const app = express();

app.use(express.json());

// Mock Data
const resumes = [
  { id: 1, title: 'Software Engineer', candidate: 'John Doe' },
  { id: 2, title: 'Product Manager', candidate: 'Jane Smith' }
];

// Routes
app.get('/api/status', (req, res) => {
  res.status(200).json({ status: 'Backend is running smoothly', timestamp: new Date() });
});

app.get('/api/resumes', (req, res) => {
  res.status(200).json(resumes);
});

app.post('/api/resumes', (req, res) => {
  const { title, candidate } = req.body;
  if (!title || !candidate) {
    return res.status(400).json({ error: 'Title and candidate name are required' });
  }
  const newResume = { id: resumes.length + 1, title, candidate };
  resumes.push(newResume);
  res.status(201).json(newResume);
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;
