import { useContext } from "react";
import { NoteContext } from "../context/NoteContext";
import Notecard from "../components/Notecard";

const Home = ({ activeTab = "all", searchQuery = "" }) => {
  const { notes, loading } = useContext(NoteContext);

  // Safe Filter Logic with Optional Chaining
  const filteredNotes = (notes || []).filter(note => {
    if (!note) return false;

    // Optional chaining (?.) aur fallback (|| "") use kiya taaki filter crash na ho
    const noteTitle = (note.title || "").toLowerCase();
    const noteContent = (note.content || "").toLowerCase();
    const query = (searchQuery || "").toLowerCase();

    const matchesSearch = noteTitle.includes(query) || noteContent.includes(query);

    if (!matchesSearch) return false;

    switch (activeTab) {
      case "favourites": return !!note.isFavourite;
      case "trash": return !!note.isDeleted;
      case "work": return note.folder === "work";
      case "personal": return note.folder === "personal";
      default: return !note.isDeleted;
    }
  });

  return (
    <div className="w-full">
      {/* Current Active Workspace Heading Label */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase text-slate-500 tracking-widest px-1">
          {activeTab === "all" && " All Notes"}
          {activeTab === "favourites" && "⭐ Current View: Starred Favourites"}
          {activeTab === "trash" && "🗑️ Current View: Recently Deleted Trash"}
          {activeTab === "personal" && "🏡 Current View: Personal Folder"}
        </h2>
        
        <span className="text-xs text-slate-500 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
          Total: {filteredNotes.length}
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 h-[180px] animate-pulse" />
          ))}
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-24 border border-dashed border-slate-800 rounded-2xl bg-slate-900/10 max-w-md mx-auto p-6">
          <h3 className="text-base font-semibold text-slate-300">No matching documents</h3>
          <p className="text-xs text-slate-500 mt-1">This specific view parameters returned zero results.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <Notecard key={note._id || note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;