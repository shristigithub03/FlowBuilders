# FlowBuilder - Workflow Builder UI

A React-based visual workflow builder with node-based editing capabilities.

## Features
- 📊 Visual workflow canvas with draggable nodes
- 🎨 Multiple node types (Start, Action, Branch, End)
- 🔗 Automatic connection lines between nodes
- ✏️ Edit node labels inline
- ➕ Add nodes to any non-End node
- ❌ Delete nodes with automatic reconnection
- ⏪ Undo/Redo functionality
- 💾 Save workflow to console
- 📱 Responsive design

## Node Types
1. **Start** - Initial node (cannot be deleted)
2. **Action** - Single step task (one child)
3. **Branch** - Decision point (True/False branches)
4. **End** - Final step (no children)

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
git clone https://github.com/yourusername/flowbuilder.git
cd flowbuilder
npm install
npm start