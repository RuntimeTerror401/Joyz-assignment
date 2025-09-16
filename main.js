import { COLUMNS, $, renderColumn } from './domUtils.js';
import { loadTasks, saveTasks, makeId } from './storage.js';
import { initializeDragAndDrop } from './dragAndDrop.js';

let tasks = loadTasks(); //load tasks from localStorage if present

/** Renders only specified columns, ensuring minimal DOM updates. */
function renderOnly(columns) {
  const unique = new Set(columns.filter(Boolean));
  for (const col of unique) renderColumn(col, tasks[col]);
}

/** First render (or if column structure changes) */
function renderAll() {
  for (const col of COLUMNS) renderColumn(col, tasks[col]);
}

/**
 * Move a task to another column.
 * Returns { from, to, moved } or null if not found.
 */
function moveTask(taskId, toColumn) {
  if (!tasks[toColumn]) return null;

  let fromColumn = null;
  let taskObj = null;

  for (const col of COLUMNS) {
    const idx = tasks[col].findIndex((t) => t.id === taskId);
    if (idx !== -1) {
      fromColumn = col; // the column the task is coming from
      taskObj = tasks[col].splice(idx, 1)[0]; // the task object
      break;
    }
  }

  if (!taskObj) return null;

  if (fromColumn === toColumn) {
    // drop to end if same column
    tasks[fromColumn].push(taskObj);
    return { from: fromColumn, to: toColumn, moved: false };
  }

  tasks[toColumn].push(taskObj);
  return { from: fromColumn, to: toColumn, moved: true }; // move was successful
}

/** Handle new task form submit (#add-task-form) */
function onFormSubmit(event) {
  event.preventDefault(); // prevent default form submission (page reload)
  const titleEl = $('#task-title');
  const descEl = $('#task-desc');

  const title = titleEl?.value.trim() || '';
  const description = descEl?.value.trim() || '';

  if (!title) {
    titleEl?.focus(); // focus on title input if no title
    return;
  }

  const task = { id: makeId(), title, description };
  tasks['todo'].push(task); // add task to todo column

  saveTasks(tasks);
  renderOnly(['todo']);// only todo needs updating

  event.target.reset();
  titleEl?.focus();
}

function init() {
  renderAll();

  initializeDragAndDrop({
    onDrop: (taskId, toColumn) => {
      const res = moveTask(taskId, toColumn);
      if (!res) return;
      saveTasks(tasks);
      // Minimal update: only the impacted columns
      renderOnly([res.from, res.to]);
    }
  });

  const form = document.getElementById('add-task-form');
  if (form) form.addEventListener('submit', onFormSubmit);
}

document.addEventListener('DOMContentLoaded', init);
