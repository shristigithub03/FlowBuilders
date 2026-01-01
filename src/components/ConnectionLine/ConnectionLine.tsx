import React from 'react';
import { WorkflowNode } from '../../types';
import './ConnectionLine.css';

interface ConnectionLineProps {
  source: WorkflowNode;
  target: WorkflowNode;
  branchName?: string;
}

const ConnectionLine: React.FC<ConnectionLineProps> = ({ source, target, branchName }) => {
  const startX = source.position.x + 180; // Node width
  const startY = source.position.y + 40;  // Node center (80px height / 2)
  
  const endX = target.position.x;
  const endY = target.position.y + 40;

  // Calculate control points for curved line
  const midX = (startX + endX) / 2;
  
  const pathData = `
    M ${startX} ${startY}
    C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}
  `;

  return (
    <svg className="connection-line">
      {/* Curved connection line */}
      <path
        d={pathData}
        fill="none"
        stroke="#94a3b8"
        strokeWidth="2"
        markerEnd="url(#arrowhead)"
      />
      
      {/* Branch label */}
      {branchName && (
        <text
          x={midX}
          y={(startY + endY) / 2 - 10}
          fill="#64748b"
          fontSize="12"
          fontWeight="600"
          textAnchor="middle"
          className="connection-label"
        >
          {branchName}
        </text>
      )}
      
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
        </marker>
      </defs>
    </svg>
  );
};

export default ConnectionLine;