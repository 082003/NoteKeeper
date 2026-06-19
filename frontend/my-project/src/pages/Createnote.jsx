import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { NoteContext } from '../context/NoteContext';

function Createnote() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [folder, setFolder] = useState('personal');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addNote } = useContext(NoteContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    // 1. Browser reload loop prevent karenge
    e.preventDefault(); 
    
    if (!title.trim() || !content.trim()) return;

    try {
      setIsSubmitting(true);
      
      const newNote = {
        title: title.trim(),
        content: content.trim(),
        folder: folder,
        isFavourite: false,
        isDeleted: false,
        date: new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        })
      };

      // 2. Context function execution check
      await addNote(newNote);

      // 3. Cleanup Form Inputs
      setTitle('');
      setContent('');

      // 4. Smooth Instant Route Redirect
      navigate('/', { replace: true });
      
    } catch (error) {
      console.error("Submitting process crashed. Redirecting anyway:", error);
      // Fallback navigation in case of silent promise blocking
      navigate('/');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[75vh] p-4">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
        
        <h2 className="text-xl font-bold text-center text-white mb-6 tracking-tight flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
          Create a New Note
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title input element */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Title</label>
            <input
              type="text"
              placeholder="Enter title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
              required
            />
          </div>

          {/* Folder Category filter assignment dropdown */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Assign Folder</label>
            <select
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="personal">🏡 Personal</option>
              <option value="work">💼 Work</option>
            </select>
          </div>

          {/* Notes description textarea box */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</label>
            <textarea
              placeholder="Write your note here..."
              rows="5"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white resize-none focus:outline-none focus:border-indigo-500 transition-all"
              required
            ></textarea>
          </div>

          {/* Core Submission Trigger Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-all active:scale-[0.98] disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span>Adding Note...</span>
              </>
            ) : (
              "Add Note"
            )}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Createnote;