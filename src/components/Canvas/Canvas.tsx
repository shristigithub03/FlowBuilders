import React from 'react';
import Node from '../Node/Node';
import ConnectionLine from '../ConnectionLine/ConnectionLine';
import { WorkflowNode, NodeType } from '../../types';  // Added NodeType import
import './Canvas.css';

interface CanvasProps {
  nodes: Record<string, WorkflowNode>;
  rootId: string;
  onAddNode: (parentId: string, type: NodeType, branchName?: string) => void;  // Changed to NodeType
  onDeleteNode: (nodeId: string) => void;
  onUpdateNode: (nodeId: string, updates: Partial<WorkflowNode>) => void;
}

const Canvas: React.FC<CanvasProps> = ({
  nodes,
  rootId,
  onAddNode,
  onDeleteNode,
  onUpdateNode
}) => {
  // Get all connections between nodes
  const connections = Object.values(nodes).flatMap(node =>
    node.children.map(childId => ({
      id: `${node.id}-${childId}`,
      source: node,
      target: nodes[childId],
      branchName: nodes[childId]?.branchName
    }))
  );

  return (
    <div className="canvas">
      {/* Background grid */}
      <div className="canvas-grid" />

      {/* Render all connections */}
      {connections.map(conn => (
        <ConnectionLine
          key={conn.id}
          source={conn.source}
          target={conn.target}
          branchName={conn.branchName}
        />
      ))}

      {/* Render all nodes */}
      {Object.values(nodes).map(node => (
        <Node
          key={node.id}
          node={node}
          onAddNode={onAddNode}
          onDeleteNode={onDeleteNode}
          onUpdateNode={onUpdateNode}
        />
      ))}
    </div>
  );
};

export default Canvas;