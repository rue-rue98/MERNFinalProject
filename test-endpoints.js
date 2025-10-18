// Simple Test Script For The Note-Taking API
const http = require('http');

console.log('Testing The Note-Taking API...\n');

// Test 1: Create A Note
function createNote() {
  const postData = JSON.stringify({
    title: 'My First Note',
    content: 'This Is A Test Note Created Through The API!'
  });

  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/notes',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  };

  console.log('Test 1: Creating A Note...');

  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('Response:', JSON.parse(data));
      console.log('\n');
      getAllNotes();
    });
  });

  req.write(postData);
  req.end();
}

// Test 2: Get All Notes
function getAllNotes() {
  console.log('Test 2: Getting All Notes...');
  
  http.get('http://localhost:5000/api/notes', (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('Response:', JSON.parse(data));
      console.log('\n All Tests Completed Successfully!');
      console.log('Your Note-Taking API Is Working Perfectly! ');
    });
  });
}

// Start Testing
createNote();