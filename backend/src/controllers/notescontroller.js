import Note from "../models/note.js";
// Controller functions for notes
export async function getNotes (_, res)  {
  try {
    const notes = (await Note.find().sort({ createdAt: -1 }));// Sort notes by creation date in descending order
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error fetching notes:", error);
    res.status(500).json({ message: "Error fetching notes" });
  }
};
// Get a note by ID
export async function getNotesbyId (req, res) {
  try {
    const note = await Note.findById(req.params.id); 
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error("Error fetching note by ID:", error);
    res.status(500).json({ message: "Error fetching note by ID" });
  }
};
// Create a new note
export async function createNote (req, res) {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const savednote = await note.save();
    res.status(201).json(savednote);
  } catch (error) { 
    console.error("Error creating note:", error);
    res.status(500).json({ message: "Error creating note" });
  }
}; 
// Update an existing note
export async function updateNote (req, res) {
  try {
    const {title, content} = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content },{ new: true });
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(updateNote);
  } catch (error) {
    console.error("Error updating note:", error);
    res.status(500).json({ message: "Error updating note" });
  }
};
// Delete a note
export async function deleteNote (req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error deleting note:", error);
    res.status(500).json({ message: "Error deleting note" });
  }
};