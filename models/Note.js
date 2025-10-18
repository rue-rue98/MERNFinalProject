const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({  // This Defines What A Note Looks Like In The Database
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  }
}, { timestamps: true });  // This Automatically Adds createdAt And updatedAt Fields

const Note = mongoose.model('Note', noteSchema);  // This Creates The Note Model Based On The Schema
module.exports = Note;