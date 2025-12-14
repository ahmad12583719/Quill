import express from "express";
import { getNotes, createNote, updateNote, deleteNote, getNotesbyId } from "../controllers/notescontroller.js";

const router = express.Router();

router.get("/", getNotes);
router.post("/", createNote); 
router.get("/:id", getNotesbyId);              
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);
export default router;