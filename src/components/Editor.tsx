import React from 'react';

interface EditorProps {
  content: string;
  onContentChange: (content: string) => void;
  placeholder?: string;
}

const Editor: React.FC<EditorProps> = ({ content, onContentChange, placeholder }) => {
  return (
    <section className="editor-pane">
      <div className="pane-header">
        <span className="badge">Markdown</span>
      </div>
      <textarea
        value={content}
        onChange={(e) => onContentChange(e.target.value)}
        placeholder={placeholder || "Write your markdown here..."}
        spellCheck={false}
      />
    </section>
  );
};

export default Editor;
