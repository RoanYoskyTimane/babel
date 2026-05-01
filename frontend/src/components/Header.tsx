import React from 'react';
import { Save, Download, Sparkles, FileText } from 'lucide-react';

interface HeaderProps {
  fileName: string;
  onFileNameChange: (name: string) => void;
  onSave: () => void;
  onDownload: () => void;
  onGrammarCheck: () => void;
  isSaving?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  fileName,
  onFileNameChange,
  onSave,
  onDownload,
  onGrammarCheck,
  isSaving
}) => {
  return (
    <header className="header">
      <div className="header-left">
        <FileText className="icon-accent" size={20} />
        <input
          className="file-input"
          value={fileName}
          onChange={(e) => onFileNameChange(e.target.value)}
          placeholder="filename.md"
        />
      </div>
      
      <div className="header-actions">
        <button className="btn btn-secondary" onClick={onGrammarCheck} title="Grammar Check">
          <Sparkles size={18} />
          <span>Grammar</span>
        </button>
        <button className="btn btn-secondary" onClick={onDownload} title="Download Markdown">
          <Download size={18} />
          <span>Download</span>
        </button>
        <button className="btn btn-primary" onClick={onSave} disabled={isSaving}>
          <Save size={18} />
          <span>{isSaving ? 'Saving...' : 'Save Note'}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
