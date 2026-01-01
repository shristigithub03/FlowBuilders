import { NodeType, Position } from '../types';

export const generateNodeId = (type: NodeType): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return `${type.toLowerCase()}-${timestamp}-${random}`;
};

export const calculateNodePosition = (
  parentPosition: Position,
  parentType: NodeType,
  siblingIndex: number
): Position => {
  // INCREASE SPACING SIGNIFICANTLY
  const baseSpacing = { x: 300, y: 200 }; // Increased: 250->300, 120->200
  
  switch (parentType) {
    case 'BRANCH':
      // SIMPLE VERTICAL STACK for branches (no fan-out)
      // This prevents overlapping
      const branchXOffset = 250; // Move branches to the right
      const branchYSpacing = 180; // Good vertical spacing
      
      return {
        x: parentPosition.x + branchXOffset,
        y: parentPosition.y + 150 + (siblingIndex * branchYSpacing)
      };
      
    case 'START':
    case 'ACTION':
    case 'END':
      // Simple vertical flow with good spacing
      return {
        x: parentPosition.x + baseSpacing.x,
        y: parentPosition.y + (siblingIndex * baseSpacing.y)
      };
      
    default:
      return {
        x: parentPosition.x + baseSpacing.x,
        y: parentPosition.y + (siblingIndex * baseSpacing.y)
      };
  }
};

export const isValidConnection = (
  sourceType: NodeType,
  targetType: NodeType
): boolean => {
  const invalidConnections = [
    ['END', 'ACTION'],
    ['END', 'BRANCH'],
    ['END', 'START'],
    ['END', 'END']
  ];

  return !invalidConnections.some(
    ([source, target]) => source === sourceType && target === targetType
  );
};

export const getNodeChildren = (
  nodeId: string,
  nodes: Record<string, any>
): any[] => {
  const node = nodes[nodeId];
  if (!node) return [];
  
  return node.children.map((childId: string) => nodes[childId]);
};

// SIMPLIFIED overlap check - just check vertical position
export const willNodesOverlap = (
  position1: Position,
  position2: Position,
  nodeWidth: number = 200, // Increased from 180
  nodeHeight: number = 120  // Increased from 100
): boolean => {
  return (
    Math.abs(position1.x - position2.x) < nodeWidth &&
    Math.abs(position1.y - position2.y) < nodeHeight
  );
};

// SIMPLIFIED overlap prevention
export const findNonOverlappingPosition = (
  parentPosition: Position,
  parentType: NodeType,
  siblingIndex: number,
  existingPositions: Position[]
): Position => {
  // First calculate the base position
  let position = calculateNodePosition(parentPosition, parentType, siblingIndex);
  
  // Check if it overlaps with any existing position
  for (const existingPos of existingPositions) {
    if (willNodesOverlap(position, existingPos)) {
      // If overlap, just move it DOWN (simple solution)
      return {
        x: position.x,
        y: Math.max(position.y, existingPos.y + 150) // Ensure 150px gap
      };
    }
  }
  
  return position;
};