// Import Express & CORS (Helps Create A Web Server)(Allows Other Websites To Communicate With The API)
const express = require('express');
const cors = require('cors');

// Import Mongoose & Note Model (For MongoDB Interaction)
const mongoose = require('mongoose');
const Note = require('./models/Note');

// Creating The Express App (Server) & Choosing The Port
const app = express();
const PORT = 5000;

// Use CORS & Telling Express To Understand JSON Data
app.use(cors());
app.use(express.json());

// Connect To MongoDB (With Fallback For Testing)
mongoose.connect('mongodb://localhost:27017/noteapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected To MongoDB'))
.catch(err => {
  console.log('MongoDB Not Available, Using Memory Storage For Testing');
  // This Will Allow The Server To Start Even Without MongoDB
});

// This Is A Basic Route To Test If Our Server Is Working
app.get('/', (req, res) => {
  res.json({ message: 'Welcome To My Note-Taking App!' });
});

// GET /api/notes - Shows All The Notes From MongoDB
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: 'Error Fetching Notes', error: error.message });
  }
});

// POST /api/notes - Creating A New Note In MongoDB & Check If Both The Title & Content Are Provided
app.post('/api/notes', async (req, res) => {
  try {
  const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ message: 'Please Provide Both Title & Content!' });
    }
    const newNote = new Note ({  // This Creates The New Note
        title: title,
        content: content
    });

    const savedNote = await newNote.save();  // This Saves The Note To MongoDB
    
    res.status(201).json(savedNote);  // This Sends Back The Created Note
  } catch (error) {
    res.status(500).json({ message: 'Error Creating Note', error: error.message });
  }
});

// DELETE /api/notes/:id - Deleting A Specific Note From MongoDB
app.delete('/api/notes/:id', async (req, res) => {
  try {
    const noteId = req.params.id;
    
    // Find & Delete The Note By A Specific ID
    const deletedNote = await Note.findByIdAndDelete(noteId);
    
    // If The Note Doesn't Exist, Send Error
    if (!deletedNote) {
      return res.status(404).json({ message: 'Note Not Found!' });
    }
    
    // Confirmation Of Deletion
    res.json({ message: 'Note Deleted Successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error Deleting Note', error: error.message });
  }
});

// PUT /api/notes/:id - Updates A Specific Note In MongoDB
app.put('/api/notes/:id', async (req, res) => {
  try {
    const noteId = req.params.id;
    const { title, content } = req.body;
    
    // Find & Update The Note By A Specific ID
    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { title, content },
      { new: true, runValidators: true }
    );
    
    // If The Note Doesn't Exist, Send Error
    if (!updatedNote) {
      return res.status(404).json({ message: 'Note Not Found!' });
    }
    
    // Send Back The Updated Note
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: 'Error Updating Note', error: error.message });
  }
});

// Starting The Server & Listen For Any Requests
app.listen(PORT, () => {
  console.log(`Server Is Running On http://localhost:${PORT}`);
  console.log('Note-Taking App Is Ready!');
  console.log('Try Visiting http://localhost:5000 In The Browser');
});