import { architectureData } from './data/engineering.js';

class NavigationState {
  constructor() {
    this.stack = [
      { level: 0, title: 'Context Map' }
    ];
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    const currentState = this.getCurrentState();
    this.listeners.forEach(listener => listener(currentState, this.stack));
  }

  getCurrentState() {
    return this.stack[this.stack.length - 1];
  }

  navigateToContext(contextId) {
    const context = architectureData.contexts[contextId];
    if (!context) return;

    this.stack = [
      { level: 0, title: 'Context Map' },
      { level: 1, title: context.name, contextId }
    ];
    this.notify();
  }

  navigateToProcess(contextId, processId) {
    const context = architectureData.contexts[contextId];
    const process = context?.processes?.find(p => p.id === processId);
    if (!process) return;

    this.stack = [
      { level: 0, title: 'Context Map' },
      { level: 1, title: context.name, contextId },
      { level: 2, title: `${process.id}: ${process.name}`, contextId, processId }
    ];
    this.notify();
  }

  navigateToBranch(contextId, processId, branch = 'features') {
    const context = architectureData.contexts[contextId];
    const process = context?.processes?.find(p => p.id === processId);
    
    this.stack = [
      { level: 0, title: 'Context Map' },
      { level: 1, title: context.name, contextId },
      { level: 2, title: `${process.id}: ${process.name}`, contextId, processId },
      { level: 3, title: branch === 'features' ? 'Branch A: Features & BDD' : 'Branch B: Published Events', contextId, processId, branch }
    ];
    this.notify();
  }

  jumpToBreadcrumb(index) {
    if (index >= 0 && index < this.stack.length) {
      this.stack = this.stack.slice(0, index + 1);
      this.notify();
    }
  }

  reset() {
    this.stack = [{ level: 0, title: 'Context Map' }];
    this.notify();
  }
}

export const appState = new NavigationState();
