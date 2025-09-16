export const COLUMNS = ['todo', 'in-progress', 'done'];

// selectors tied to your index.html
export const SELECTORS = {
  columnAttr: 'data-column-id', // used to identify columns
  tasksContainerClass: 'tasks-container', // used to identify task containers inside each column
  cardClass: 'task-card', // used to identify task cards
};

export const $ = (sel, root = document) => root.querySelector(sel); // shorthand for document.querySelector

export function el(tag, attrs = {}, ...children) { // create a DOM element with attributes and children
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) { // sets attributes based on attrs object
    if (k === 'class') node.className = v;
    else if (k === 'dataset' && v && typeof v === 'object') {
      for (const [dk, dv] of Object.entries(v)) node.dataset[dk] = dv;
    } else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2), v);
    } else if (v != null) {
      node.setAttribute(k, v);
    }
  }
  for (const ch of children) node.append(ch?.nodeType ? ch : document.createTextNode(ch)); // append children
  return node;
}

export function columnContainer(columnId) { // returns the tasks container for a given column
  const col = document.querySelector(`[${SELECTORS.columnAttr}="${columnId}"]`);
  if (!col) return null;
  return col.querySelector(`.${SELECTORS.tasksContainerClass}`) || col;
}

export function createTaskElement(task) { // creates a task card DOM element
  const card = el(
    'div',
    { class: SELECTORS.cardClass, draggable: 'true', dataset: { taskId: task.id } },
    el('h4', {}, task.title),
    task.description ? el('p', {}, task.description) : ''
  );
  return card;
}

/** Render exactly one column list */
export function renderColumn(columnId, list) { // renders a column with its tasks
  const container = columnContainer(columnId);
  if (!container) return;
  container.innerHTML = '';
  for (const t of list) container.appendChild(createTaskElement(t));
}
