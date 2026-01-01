import React, { useMemo } from 'react'; // ADD useMemo import
import Node from '../Node/Node';
import ConnectionLine from '../ConnectionLine/ConnectionLine';
import { WorkflowNode, NodeType } from '../../types';
import './Canvas.css';

interface CanvasProps {
  nodes: Record<string, WorkflowNode>;
  rootId: string;
  onAddNode: (parentId: string, type: NodeType, branchName?: string) => void;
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

  // ADD THIS: Calculate canvas size based on node positions
  const canvasSize = useMemo(() => {
    let maxX = 1200; // Minimum width
    let maxY = 800;  // Minimum height
    
    Object.values(nodes).forEach(node => {
      // Check the farthest node positions
      maxX = Math.max(maxX, node.position.x + 250);
      maxY = Math.max(maxY, node.position.y + 200);
    });
    
    // Add some padding
    return { 
      width: maxX + 100, 
      height: maxY + 100 
    };
  }, [nodes]);

  return (
    // UPDATE THIS DIV: Add dynamic sizing
    <div 
      className="canvas" 
      style={{
        minWidth: `${canvasSize.width}px`,
        minHeight: `${canvasSize.height}px`
      }}
    >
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