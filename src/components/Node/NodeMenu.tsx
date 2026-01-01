import React from 'react';
import { NodeType } from '../../types';
import './NodeMenu.css';

interface NodeMenuProps {
  x: number;
  y: number;
  onSelect: (type: NodeType) => void;
  onClose: () => void;
}

const NODE_OPTIONS = [
  { type: 'ACTION' as NodeType, label: 'Action Node', icon: '⚡' },
  { type: 'BRANCH' as NodeType, label: 'Branch Node', icon: '🌿' },
  { type: 'END' as NodeType, label: 'End Node', icon: '⏹️' },
];

const NodeMenu: React.FC<NodeMenuProps> = ({ x, y, onSelect, onClose }) => {
  return (
    <div
      className="node-menu-overlay"
      onClick={onClose}
    >
      <div
        className="node-menu"
        style={{ left: x, top: y }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="node-menu-header">
          <span>Add Node</span>
          <button className="node-menu-close" onClick={onClose}>×</button>
        </div>
        <div className="node-menu-options">
          {NODE_OPTIONS.map((option) => (
            <button
              key={option.type}
              className="node-menu-option"
              onClick={() => onSelect(option.type)}
            >
              <span className="node-menu-icon">{option.icon}</span>
              <span className="node-menu-label">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NodeMenu;