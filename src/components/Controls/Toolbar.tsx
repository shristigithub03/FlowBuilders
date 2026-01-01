import React from 'react';
import './Toolbar.css';

interface ToolbarProps {
  onUndo: () => void;
  onRedo: () => void;
  onSave: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onUndo,
  onRedo,
  onSave,
  canUndo,
  canRedo
}) => {
  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <h2 className="toolbar-title">Workflow Controls</h2>
      </div>
      
      <div className="toolbar-right">
        <button
          className="toolbar-btn undo-btn"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo last action"
        >
          <span className="toolbar-icon">↶</span>
          Undo
        </button>
        
        <button
          className="toolbar-btn redo-btn"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo last action"
        >
          <span className="toolbar-icon">↷</span>
          Redo
        </button>
        
        <button
          className="toolbar-btn save-btn"
          onClick={onSave}
          title="Save workflow to console"
        >
          <span className="toolbar-icon">💾</span>
          Save
        </button>
        
        <div className="toolbar-info">
          <span className="info-icon">ℹ️</span>
          <span>Ctrl+Z / Ctrl+Y for shortcuts</span>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;