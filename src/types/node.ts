export type NodeType = 'START' | 'ACTION' | 'BRANCH' | 'END';

export interface Position {
  x: number;
  y: number;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  label: string;
  position: Position;
  children: string[];
  parentId?: string;
  branchName?: string;
  branchLabels?: Record<string, string>;
  data?: Record<string, any>;
}

export interface Connection {
  id: string;
  sourceId: string;
  targetId: string;
  branchName?: string;
}