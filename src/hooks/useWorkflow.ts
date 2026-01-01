import { useState, useCallback, useEffect } from 'react';
import { WorkflowState, WorkflowNode, NodeType } from '../types';
import { generateNodeId, findNonOverlappingPosition } from '../utils/nodeHelpers';
import { saveToHistory, getFromHistory } from '../utils/historyHelpers';

const createInitialWorkflow = (): WorkflowState => {
  const startNode: WorkflowNode = {
    id: 'start-1',
    type: 'START',
    label: 'Start Workflow',
    position: { x: 25, y: 45 },
    children: [],
    data: {}
  };

  return {
    nodes: { [startNode.id]: startNode },
    rootId: startNode.id,
    version: '1.0.0',
    lastUpdated: new Date().toISOString()
  };
};

export const useWorkflow = () => {
  const [workflow, setWorkflow] = useState<WorkflowState>(createInitialWorkflow);
  const [history, setHistory] = useState<WorkflowState[]>([workflow]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const addNode = useCallback((
    parentId: string,
    type: NodeType,
    branchName?: string
  ) => {
    setWorkflow(prev => {
      const parent = prev.nodes[parentId];
      if (!parent || parent.type === 'END') return prev;

      const newNodeId = generateNodeId(type);
      
      // Calculate position for new node with overlap prevention
      const siblings = parent.children.map(id => prev.nodes[id]);
      const siblingPositions = siblings.map(sib => sib.position);
      const newPosition = findNonOverlappingPosition(
        parent.position,
        parent.type,
        siblings.length,
        siblingPositions
      );

      const newNode: WorkflowNode = {
        id: newNodeId,
        type,
        label: `${type.charAt(0) + type.slice(1).toLowerCase()} Node`,
        position: newPosition,
        children: [],
        parentId,
        branchName,
        data: {}
      };

      // Update parent node
      const updatedParent = {
        ...parent,
        children: [...parent.children, newNodeId]
      };

      // For branch nodes, track branch labels
      if (parent.type === 'BRANCH' && branchName) {
        updatedParent.branchLabels = {
          ...parent.branchLabels,
          [newNodeId]: branchName
        };
      }

      const newWorkflow = {
        ...prev,
        nodes: {
          ...prev.nodes,
          [parentId]: updatedParent,
          [newNodeId]: newNode
        },
        lastUpdated: new Date().toISOString()
      };

      // Save to history
      const newHistory = saveToHistory(history, historyIndex, newWorkflow);
      setHistory(newHistory.history);
      setHistoryIndex(newHistory.index);

      return newWorkflow;
    });
  }, [history, historyIndex]);

  const deleteNode = useCallback((nodeId: string) => {
    setWorkflow(prev => {
      const nodeToDelete = prev.nodes[nodeId];
      if (!nodeToDelete || nodeToDelete.type === 'START') return prev;

      const parentId = nodeToDelete.parentId;
      if (!parentId) return prev;

      const parent = prev.nodes[parentId];
      const updatedNodes = { ...prev.nodes };

      // Remove the node from parent's children
      const updatedParent = {
        ...parent,
        children: parent.children.filter(id => id !== nodeId)
      };

      // Connect parent to grandchildren
      nodeToDelete.children.forEach(childId => {
        const child = updatedNodes[childId];
        if (child) {
          updatedNodes[childId] = {
            ...child,
            parentId: parentId
          };
          updatedParent.children.push(childId);
        }
      });

      // Remove the deleted node
      delete updatedNodes[nodeId];

      // If parent is branch node, clean up branch labels
      if (parent.type === 'BRANCH' && parent.branchLabels) {
        delete updatedParent.branchLabels?.[nodeId];
      }

      const newWorkflow = {
        ...prev,
        nodes: {
          ...updatedNodes,
          [parentId]: updatedParent
        },
        lastUpdated: new Date().toISOString()
      };

      // Save to history
      const newHistory = saveToHistory(history, historyIndex, newWorkflow);
      setHistory(newHistory.history);
      setHistoryIndex(newHistory.index);

      return newWorkflow;
    });
  }, [history, historyIndex]);

  const updateNode = useCallback((nodeId: string, updates: Partial<WorkflowNode>) => {
    setWorkflow(prev => {
      const node = prev.nodes[nodeId];
      if (!node) return prev;

      const updatedNode = { ...node, ...updates };
      
      const newWorkflow = {
        ...prev,
        nodes: {
          ...prev.nodes,
          [nodeId]: updatedNode
        },
        lastUpdated: new Date().toISOString()
      };

      // Save to history
      const newHistory = saveToHistory(history, historyIndex, newWorkflow);
      setHistory(newHistory.history);
      setHistoryIndex(newHistory.index);

      return newWorkflow;
    });
  }, [history, historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const { workflow: prevWorkflow, index } = getFromHistory(history, historyIndex - 1);
      setWorkflow(prevWorkflow);
      setHistoryIndex(index);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const { workflow: nextWorkflow, index } = getFromHistory(history, historyIndex + 1);
      setWorkflow(nextWorkflow);
      setHistoryIndex(index);
    }
  }, [history, historyIndex]);

  const saveWorkflow = useCallback(() => {
    console.log('=== Workflow State ===');
    console.log('Structure:', workflow);
    console.log('Nodes:', Object.values(workflow.nodes));
    console.log('Last Updated:', workflow.lastUpdated);
    console.log('=====================');
    alert('Workflow saved to console! Check Developer Tools.');
  }, [workflow]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) {
          e.preventDefault();
          undo();
        } else if (e.key === 'y' || (e.key === 'z' && e.shiftKey)) {
          e.preventDefault();
          redo();
        } else if (e.key === 's') {
          e.preventDefault();
          saveWorkflow();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, saveWorkflow]);

  return {
    workflow,
    addNode,
    deleteNode,
    updateNode,
    undo,
    redo,
    saveWorkflow,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1
  };
};