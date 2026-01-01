import React from 'react';
import Canvas from './components/Canvas/Canvas';
import Toolbar from './components/Controls/Toolbar';
import { useWorkflow } from './hooks/useWorkflow';
import './App.css';

function App() {
  const {
    workflow,
    addNode,
    deleteNode,
    updateNode,
    undo,
    redo,
    saveWorkflow,
    canUndo,
    canRedo,
  } = useWorkflow();

  return (
    <div className="App">
      <header className="app-header">
        <h1>FlowBuilder</h1>
        <p className="app-subtitle">Interactive Workflow Builder</p>
      </header>

      <Toolbar
        onUndo={undo}
        onRedo={redo}
        onSave={saveWorkflow}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div className="instructions-panel">
        <h3>How to Use:</h3>
        <ul>
          <li>• Click on a node to edit its label</li>
          <li>• Click the <span className="icon-plus">+</span> button to add a new node</li>
          <li>• Click the <span className="icon-delete">×</span> button to delete a node</li>
          <li>• Branch nodes can have multiple branches (True/False)</li>
          <li>• Use Undo/Redo to revert changes</li>
        </ul>
      </div>

      <div className="canvas-wrapper">
        <Canvas
          nodes={workflow.nodes}
          rootId={workflow.rootId}
          onAddNode={addNode}
          onDeleteNode={deleteNode}
          onUpdateNode={updateNode}
        />
      </div>

      <footer className="app-footer">
        <p>FlowBuilder - Workflow Visualization Tool</p>
      </footer>
    </div>
  );
}

export default App;