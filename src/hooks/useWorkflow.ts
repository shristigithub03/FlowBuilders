import { useState, useCallback, useEffect } from 'react';
import { WorkflowState, WorkflowNode, NodeType } from '../types';
import { generateNodeId, calculateNodePosition } from '../utils/nodeHelpers';
import { saveToHistory, getFromHistory } from '../utils/historyHelpers';

const createInitialWorkflow = (): WorkflowState => {
  const startNode: WorkflowNode = {
    id: 'start-1',
    type: 'START',
    label: 'Start Workflow',
    position: { x: 50, y: 200 },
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
      
      // Calculate position for new node
      const siblings = parent.children.map(id => prev.nodes[id]);
      const newPosition = calculateNodePosition(
        parent.position,
        parent.type,
        siblings.length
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
      console.log('Undo performed, history index:', index);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const { workflow: nextWorkflow, index } = getFromHistory(history, historyIndex + 1);
      setWorkflow(nextWorkflow);
      setHistoryIndex(index);
      console.log('Redo performed, history index:', index);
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

  // Keyboard shortcuts - IMPROVED VERSION
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Debug: Log all key presses
      // console.log('Key:', e.key, 'Ctrl:', e.ctrlKey, 'Shift:', e.shiftKey, 'Meta:', e.metaKey);
      
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault(); // Prevent browser defaults
        
        const key = e.key.toLowerCase();
        
        if (key === 'z') {
          if (e.shiftKey) {
            console.log('Ctrl+Shift+Z pressed - Redo');
            redo();
          } else {
            console.log('Ctrl+Z pressed - Undo');
            undo();
          }
        } else if (key === 'y') {
          console.log('Ctrl+Y pressed - Redo');
          redo();
        } else if (key === 's') {
          console.log('Ctrl+S pressed - Save');
          saveWorkflow();
        }
      }
    };

    // Add event listener with capture to ensure it fires
    window.addEventListener('keydown', handleKeyDown, true);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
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