import { WorkflowNode, Position } from '../types';

export const calculateLayout = (
  nodes: Record<string, WorkflowNode>,
  rootId: string
): Record<string, WorkflowNode> => {
  const updatedNodes = { ...nodes };
  const visited = new Set<string>();
  
  const layoutNode = (nodeId: string, depth: number, index: number): Position => {
    const node = updatedNodes[nodeId];
    if (visited.has(nodeId)) return node.position;
    
    visited.add(nodeId);
    
    // Calculate position based on depth and index
    const baseX = 50 + (depth * 250);
    const baseY = 100 + (index * 150);
    
    const position: Position = { x: baseX, y: baseY };
    
    // Update node position
    updatedNodes[nodeId] = {
      ...node,
      position
    };
    
    // Layout children
    node.children.forEach((childId, childIndex) => {
      layoutNode(childId, depth + 1, index + childIndex);
    });
    
    return position;
  };
  
  layoutNode(rootId, 0, 0);
  return updatedNodes;
};

export const centerNode = (
  node: WorkflowNode,
  containerWidth: number,
  containerHeight: number
): Position => {
  const nodeWidth = 180;
  const nodeHeight = 80;
  
  return {
    x: (containerWidth - nodeWidth) / 2,
    y: (containerHeight - nodeHeight) / 2
  };
};