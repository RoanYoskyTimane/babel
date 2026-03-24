import React from 'react';

interface PreviewProps {
  html: string;
}

const Preview: React.FC<PreviewProps> = ({ html }) => {
  return (
    <section className="preview-pane">
      <div className="pane-header">
        <span className="badge badge-accent">Preview</span>
      </div>
      <div 
        className="preview-content"
        dangerouslySetInnerHTML={{ __html: html }} 
      />
    </section>
  );
};

export default Preview;
