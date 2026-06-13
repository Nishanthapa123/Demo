const express = require('express');
const { exec, execSync } = require('child_process');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Compile C program on startup
try {
  console.log('Compiling C program...');
  execSync('gcc -o a.exe main.c', { cwd: __dirname });
  console.log('Compilation successful!');
} catch (error) {
  console.error('Compilation error:', error.message);
}

// API endpoint to run the C program
app.post('/api/run', (req, res) => {
  const { class: ipClass } = req.body;
  
  // Validate input
  if (!['a', 'A', 'b', 'B', 'c', 'C'].includes(ipClass)) {
    return res.status(400).json({ error: 'Invalid class. Use A, B, or C' });
  }

  try {
    // Run the C program with piped input
    const result = execSync(`echo ${ipClass} | ./a.exe`, {
      cwd: __dirname,
      encoding: 'utf-8',
      maxBuffer: 10 * 1024 * 1024 // 10MB buffer for large output
    });

    res.json({ success: true, output: result });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Error running program',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop');
});
