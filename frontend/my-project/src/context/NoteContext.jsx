import { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../api/url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => { 
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch all notes
  const getNotes = async () => {
    setLoading(true);
    try {
      const response = await BACKEND_URL.get("/get-notes");
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };
   
  useEffect(() => {
    getNotes();
  }, []);

  // create a note (Core function with robust return resolution)
  const createNote = async (note) => {
    try {
      const res = await BACKEND_URL.post("/create-note", note);
      
      // Update local state instantly
      setNotes((prevNotes) => [res.data, ...prevNotes]);
      
      // CRITICAL: Return true explicitly so 'await' in components can successfully finish
      return res.data; 
    } catch (error) {
      console.error("Error creating note:", error);
      throw error; // Propagate error so component try-catch catches it
    }
  };

  // 🌟 SAFETY ALIAS: Taaki agar aapka page 'addNote' naam se call kare toh code break na ho
  const addNote = createNote;

  // update a note 
  const updateNote = async (id, updateNoteData) => {
    try {
      const res = await BACKEND_URL.put(`/update-note/${id}`, updateNoteData);
      setNotes(notes.map((note) => (note._id === id ? res.data : note)));
      return res.data;
    } catch (error) {
      console.error("Error updating note:", error);
      throw error;
    }
  };

  // delete a note
  const deleteNote = async (id) => {
    try {
      await BACKEND_URL.delete(`/delete-note/${id}`);
      setNotes(notes.filter((note) => (note._id !== id)));
      return true;
    } catch (error) {
      console.error("Error deleting note:", error);
      throw error;
    }
  };

  return (
    <NoteContext.Provider value={{ notes, loading, createNote, addNote, updateNote, deleteNote }}>
      {children}
    </NoteContext.Provider>
  );
};