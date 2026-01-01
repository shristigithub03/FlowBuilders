import { WorkflowState } from '../types';

export const saveToHistory = (
  history: WorkflowState[],
  currentIndex: number,
  newState: WorkflowState
): { history: WorkflowState[]; index: number } => {
  // If we're not at the end of history, discard future states
  const newHistory = history.slice(0, currentIndex + 1);
  newHistory.push(newState);
  
  return {
    history: newHistory,
    index: newHistory.length - 1
  };
};

export const getFromHistory = (
  history: WorkflowState[],
  index: number
): { workflow: WorkflowState; index: number } => {
  return {
    workflow: history[index],
    index
  };
};

export const clearHistory = (): { history: WorkflowState[]; index: number } => {
  return {
    history: [],
    index: -1
  };
};