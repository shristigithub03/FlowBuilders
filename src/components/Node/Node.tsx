import React, { useState, useRef } from 'react';
import { WorkflowNode, NodeType } from '../../types';
import { NODE_CONFIGS } from '../../constants';
import './Node.css';

interface NodeProps {
  node: WorkflowNode;
  onAddNode: (parentId: string, type: NodeType, branchName?: string) => void;
  onDeleteNode: (nodeId: string) => void;
  onUpdateNode: (nodeId: string, updates: Partial<WorkflowNode>) => void;
}

const Node: React.FC<NodeProps> = ({
  node,
  onAddNode,
  onDeleteNode,
  onUpdateNode
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(node.label);
  const [showMenu, setShowMenu] = useState(false);
  const nodeRef = useRef<HTMLDivElement>(null);

  const config = NODE_CONFIGS[node.type];

  const handleLabelSave = () => {
    if (label.trim() !== '' && label !== node.label) {
      onUpdateNode(node.id, { label: label.trim() });
    }
    setIsEditing(false);
  };

  const handleAddNode = (type: NodeType) => {
    if (node.type === 'BRANCH' && node.children.length < 2) {
      const branchName = node.children.length === 0 ? 'True' : 'False';
      onAddNode(node.id, type, branchName);
    } else if (node.type !== 'END') {
      onAddNode(node.id, type);
    }
    setShowMenu(false);
  };

  const handleDelete = () => {
    if (config.canDelete) {
      onDeleteNode(node.id);
    }
  };

  const getNodeColor = () => {
    switch(node.type) {
      case 'START': return 'node-start';
      case 'ACTION': return 'node-action';
      case 'BRANCH': return 'node-branch';
      case 'END': return 'node-end';
      default: return 'node-default';
    }
  };

  return (
    <div
      ref={nodeRef}
      className={`node ${getNodeColor()}`}
      style={{
        left: `${node.position.x}px`,
        top: `${node.position.y}px`
      }}
    >
      {/* Node header with type */}
      <div className="node-header">
        <span className="node-type">{config.label}</span>
        {config.canDelete && (
          <button
            className="node-delete-btn"
            onClick={handleDelete}
            title="Delete node"
          >
            ×
          </button>
        )}
      </div>

      {/* Node content */}
      <div className="node-content">
        {isEditing ? (
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleLabelSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleLabelSave();
              if (e.key === 'Escape') {
                setLabel(node.label);
                setIsEditing(false);
              }
            }}
            className="node-input"
            autoFocus
          />
        ) : (
          <div
            className="node-label"
            onClick={() => setIsEditing(true)}
            title="Click to edit"
          >
            {node.label}
          </div>
        )}

        {/* Branch indicator */}
        {node.branchName && (
          <div className="node-branch-indicator">
            {node.branchName}
          </div>
        )}
      </div>

      {/* Add button for non-END nodes */}
      {node.type !== 'END' && (
        <div className="node-actions">
          <button
            className="node-add-btn"
            onClick={() => setShowMenu(!showMenu)}
            title="Add child node"
          >
            +
          </button>

          {showMenu && (
            <div className="node-menu">
              <button onClick={() => handleAddNode('ACTION')}>
                Add Action
              </button>
              <button onClick={() => handleAddNode('BRANCH')}>
                Add Branch
              </button>
              <button onClick={() => handleAddNode('END')}>
                Add End
              </button>
            </div>
          )}
        </div>
      )}

      {/* Connection point */}
      <div className="node-connection-point" />
    </div>
  );
};

export default Node; 