import { WorkflowNode } from './node';

export interface WorkflowState {
  nodes: Record<string, WorkflowNode>;
  rootId: string;
  version: string;
  lastUpdated: string;
}

export interface HistoryState {
  past: WorkflowState[];
  present: WorkflowState;
  future: WorkflowState[];
}