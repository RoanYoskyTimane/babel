import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import type { Note } from './services/noteService';
import { noteService } from './services/noteService';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Editor from './components/Editor';
import Preview from './components/Preview';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note>({
    fileName: "welcome.md",
    content: "# Welcome to Markdown Editor\n\nStart writing your thoughts here..."
  });
  const [htmlPreview, setHtmlPreview] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  // Fetch all notes on mount
  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const allNotes = await noteService.getAllNotes();
      setNotes(allNotes);
      if (allNotes.length > 0) {
        // Only override if we actually have notes from backend
        const firstNote = allNotes[0];
        setCurrentNote(firstNote);
        syncPreview(firstNote.fileName);
      }
    } catch (err) {
      console.error("Failed to load notes:", err);
      // Fallback is handled by initial state
    }
  };

  const syncPreview = useCallback(async (fileName: string) => {
    if (!fileName) return;
    try {
      const html = await noteService.renderNote(fileName);
      setHtmlPreview(html);
    } catch (err) {
      console.error("Rendering error:", err);
      setHtmlPreview("<p class='error'>Failed to render preview. Is the backend running?</p>");
    }
  }, []);

  // Initial render for the default/current note
  useEffect(() => {
    if (currentNote.fileName) {
      syncPreview(currentNote.fileName);
    }
  }, [currentNote.fileName, syncPreview]);

  const handleSelectNote = async (fileName: string) => {
    const note = notes.find(n => n.fileName === fileName);
    if (note) {
      setCurrentNote(note);
      syncPreview(fileName);
    }
  };

  const handleNewNote = () => {
    const newFileName = `note-${Date.now()}.md`;
    const newNote = { fileName: newFileName, content: "# New Note" };
    setCurrentNote(newNote);
    setHtmlPreview("");
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Check if note exists in list to decide POST or PATCH
      const exists = notes.some(n => n.fileName === currentNote.fileName);
      if (exists) {
        await noteService.updateNote(currentNote.fileName, currentNote.content);
      } else {
        await noteService.createNote(currentNote.fileName, currentNote.content);
      }
      await loadNotes();
      alert("Note saved successfully!");
    } catch (err) {
      console.error("Save error:", err);
      alert("Failed to save note.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleContentChange = async (val: string) => {
    setCurrentNote(prev => ({ ...prev, content: val }));
    
    // Auto-update preview and debounced update (in a real app)
    // For now, let's just update the preview on change if saved
    // Actually, backend needs the content to be saved to render it based on current API structure
    // Let's call patch update and then render
    try {
      await noteService.updateNote(currentNote.fileName, val);
      syncPreview(currentNote.fileName);
    } catch (err) {
       // if not saved yet, we can't render via API easily without saving first
       // but we want live preview. 
       // I'll stick to the backend's render endpoint for now as requested.
    }
  };

  const handleDownload = () => {
    const url = noteService.getDownloadUrl(currentNote.fileName);
    window.open(url, '_blank');
  };

  const handleGrammarCheck = async () => {
    try {
      const result = await noteService.grammarCheck(currentNote.fileName);
      if (result.matches.length === 0) {
        alert("Perfect! No grammar issues found.");
      } else {
        const issues = result.matches.map(m => `- ${m.message}`).join('\n');
        alert(`Found ${result.matches.length} issues:\n${issues}`);
      }
    } catch (err) {
      alert("Grammar check failed. Make sure the note is saved.");
    }
  };

  return (
    <div className="app-container">
      <Sidebar 
        notes={notes} 
        activeNote={currentNote.fileName} 
        onNoteSelect={handleSelectNote}
        onNewNote={handleNewNote}
      />
      
      <main className="main-wrapper">
        <Header 
          fileName={currentNote.fileName}
          onFileNameChange={(name) => setCurrentNote(prev => ({ ...prev, fileName: name }))}
          onSave={handleSave}
          onDownload={handleDownload}
          onGrammarCheck={handleGrammarCheck}
          isSaving={isSaving}
        />
        
        <div className="editor-main">
          <Editor 
            content={currentNote.content} 
            onContentChange={handleContentChange} 
          />
          <Preview html={htmlPreview} />
        </div>
      </main>
    </div>
  );
};

export default App;