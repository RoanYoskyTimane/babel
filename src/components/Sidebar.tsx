import React from 'react';
import { Plus, Hash, FilePenLine } from 'lucide-react';
import type { Note } from '../services/noteService';

interface SidebarProps {
  notes: Note[];
  activeNote?: string;
  onNoteSelect: (fileName: string) => void;
  onNewNote: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ notes, activeNote, onNoteSelect, onNewNote }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>My Notes</h2>
        <button className="btn-icon" onClick={onNewNote} title="New Note">
          <Plus size={20} />
        </button>
      </div>
      
      <div className="note-list">
        {notes.length === 0 ? (
          <div className="empty-state">No notes found</div>
        ) : (
          notes.map((note) => (
            <div
              key={note.fileName}
              className={`note-item ${activeNote === note.fileName ? 'active' : ''}`}
              onClick={() => onNoteSelect(note.fileName)}
            >
              <Hash size={16} className="note-icon" />
              <span className="note-title">{note.fileName}</span>
            </div>
          ))
        )}
      </div>
      
      <div className="sidebar-footer">
        <FilePenLine size={16} />
        <span>Markdown Editor</span>
      </div>
    </aside>
  );
};

export default Sidebar;
