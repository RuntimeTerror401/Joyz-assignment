export const STORAGE_KEY = 'kanban.tasks'; // the key name through which we store the tasks in localStorage

export const DEFAULT_TASKS = {
  'todo': [],
  'in-progress': [],
  'done': []
};

export function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY); // get raw text from localStorage
  if (!raw) return structuredClone(DEFAULT_TASKS); // if no data, return default tasks
  try {
    const parsed = JSON.parse(raw); // parse the raw text into a JavaScript object
    const tasks = { ...structuredClone(DEFAULT_TASKS), ...parsed }; // create deep copy of default tasks and merge with parsed tasks
    for (const k of Object.keys(DEFAULT_TASKS)) {
      if (!Array.isArray(tasks[k])) tasks[k] = [];
    }
    return tasks;
  } catch {
    return structuredClone(DEFAULT_TASKS);
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));// convert tasks to JSON and save to localStorage
}

export function makeId() {
  return 't_' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36); // generate a random ID
}
