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
  const baseSpacing = { x: 250, y: 150 };
  
  switch (parentType) {
    case 'BRANCH':
      // Arrange branches horizontally with vertical offset
      return {
        x: parentPosition.x + baseSpacing.x + (siblingIndex * 200),
        y: parentPosition.y + baseSpacing.y
      };
    default:
      // Arrange sequentially vertically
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