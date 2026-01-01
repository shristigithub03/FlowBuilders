import { NodeType } from '../types';

export const NODE_TYPES: NodeType[] = ['START', 'ACTION', 'BRANCH', 'END'];

export const NODE_CONFIGS = {
  START: {
    label: 'Start',
    maxChildren: 1,
    canDelete: false,
    canHaveMultipleParents: false
  },
  ACTION: {
    label: 'Action',
    maxChildren: 1,
    canDelete: true,
    canHaveMultipleParents: false
  },
  BRANCH: {
    label: 'Branch',
    maxChildren: 2,
    canDelete: true,
    canHaveMultipleParents: false
  },
  END: {
    label: 'End',
    maxChildren: 0,
    canDelete: true,
    canHaveMultipleParents: false
  }
} as const;

export const BRANCH_NAMES = ['True', 'False', 'Other'] as const;