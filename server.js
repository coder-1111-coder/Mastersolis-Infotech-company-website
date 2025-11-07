// filename: server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON bodies from client requests

// --- Configuration & Initialization (Update these details!) ---
const dbConfig = {
    host: 'localhost',
    user: 'your_db_user',
    password: 'your_db_password',
    database: 'your_database_name'
};

const db = mysql.createConnection(dbConfig);

db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        return;
    }
    console.log('Successfully connected to MySQL as id ' + db.threadId);
});

// Assume jobListings and scoreResume logic is needed on the server
// NOTE: For a real application, you would import these, but for this guide,
// we'll include a placeholder for job data and scoreResume logic.
// You must copy the jobListings and scoreResume function from script.js into a utility file or directly here.

// Placeholder data (from script.js)
const jobListings = [
    { id: 'job1', keywords: ['javascript', 'react', 'node', 'mongodb', 'api', 'full stack', 'senior', 'experience'] },
    { id: 'job2', keywords: ['figma', 'adobe', 'design', 'ui', 'ux', 'user experience', 'portfolio', 'creative'] },
    { id: 'job3', keywords: ['aws', 'docker', 'kubernetes', 'devops', 'ci/cd', 'infrastructure', 'cloud'] }
];

function scoreResume(resumeText, jobKeywords) {
  const resumeLower = resumeText.toLowerCase();
  let score = 0;
  jobKeywords.forEach(keyword => {
    if (resumeLower.includes(keyword.toLowerCase())) {
      score += 10;
    }
  });
  const experienceMatch = resumeLower.match(/(\d+)\+?\s*(years?|yrs?)/gi);
  if (experienceMatch) {
    const years = Math.max(...experienceMatch.map(m => parseInt(m)));
    if (years >= 5) score += 20;
    else if (years >= 3) score += 10;
  }
  if (resumeLower.includes('bachelor') || resumeLower.includes('master') || resumeLower.includes('phd')) {
    score += 10;
  }
  return Math.min(score, 100);
}


// --- API Endpoints ---

// 1. POST: Submit a new job application
app.post('/api/applications', (req, res) => {
    const { jobId, name, email, phone, resumeText } = req.body;
    
    // Find job keywords
    const job = jobListings.find(j => j.id === jobId);
    if (!job) {
        return res.status(400).json({ message: 'Invalid job ID.' });
    }

    // Server-side AI Scoring
    const score = scoreResume(resumeText, job.keywords);

    const sql = 'INSERT INTO applications (jobId, applicantName, applicantEmail, applicantPhone, resumeText, matchScore) VALUES (?, ?, ?, ?, ?, ?)';
    const values = [jobId, name, email, phone, resumeText, score];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error('Database INSERT error:', err);
            return res.status(500).json({ message: 'Failed to submit application to database.' });
        }
        res.status(201).json({ 
            message: 'Application submitted successfully.', 
            score: score,
            id: result.insertId 
        });
    });
});

// 2. GET: Retrieve all applications for Admin Panel
app.get('/api/applications', (req, res) => {
    const sql = 'SELECT * FROM applications ORDER BY appliedDate DESC';
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Database SELECT error:', err);
            return res.status(500).json({ message: 'Failed to retrieve applications.' });
        }
        res.json(results);
    });
});


// Serve the front-end files (optional, but good practice)
// If you host front-end separately, you can remove this.
// app.use(express.static('public')); 

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});