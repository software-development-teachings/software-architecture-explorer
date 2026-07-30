import { appState } from './state.js';
import { renderContextMapView } from './views/ContextMapView.js';
import { renderContextDetailView } from './views/ContextDetailView.js';
import { renderDfdView } from './views/DfdView.js';
import { renderFeaturesView } from './views/FeaturesView.js';
import { renderEventsView } from './views/EventsView.js';

const breadcrumbList = document.getElementById('breadcrumb-list');
const appContainer = document.getElementById('app-container');
const resetBtn = document.getElementById('reset-view-btn');

function initApp() {
  resetBtn.addEventListener('click', () => appState.reset());

  appState.subscribe((currentState, stack) => {
    renderBreadcrumbs(stack);
    renderActiveView(currentState);
  });

  appState.notify();
}

function renderBreadcrumbs(stack) {
  breadcrumbList.innerHTML = '';

  stack.forEach((item, index) => {
    const isLast = index === stack.length - 1;
    const li = document.createElement('li');
    li.className = `breadcrumb-item ${isLast ? 'active' : ''}`;

    if (isLast) {
      li.textContent = item.title;
    } else {
      const a = document.createElement('a');
      a.textContent = item.title;
      a.addEventListener('click', () => appState.jumpToBreadcrumb(index));
      li.appendChild(a);

      const sep = document.createElement('span');
      sep.className = 'breadcrumb-separator';
      sep.textContent = ' ❯ ';
      li.appendChild(sep);
    }

    breadcrumbList.appendChild(li);
  });
}

function renderActiveView(currentState) {
  appContainer.innerHTML = '';

  switch (currentState.level) {
    case 0:
      renderContextMapView(appContainer);
      break;
    case 1:
      renderContextDetailView(appContainer, currentState.contextId);
      break;
    case 2:
      renderDfdView(appContainer, currentState.contextId, currentState.processId);
      break;
    case 3:
      if (currentState.branch === 'features') {
        renderFeaturesView(appContainer, currentState.contextId, currentState.processId);
      } else {
        renderEventsView(appContainer, currentState.contextId, currentState.processId);
      }
      break;
    default:
      renderContextMapView(appContainer);
  }
}

document.addEventListener('DOMContentLoaded', initApp);
