// Initializes event listeners for dragging task cards and dropping them into columns
export function initializeDragAndDrop({ onDrop } = {}) {
    // Delegate dragstart from any .task-card to handle dynamic cards
    document.addEventListener('dragstart', (event) => {
      const card = event.target?.closest?.('.task-card');
      if (!card) return;
      const id = card.dataset.taskId;
      if (!id) return;
  
      event.dataTransfer.setData('text/plain', id); // Set task ID for transfer (required for Firefox)
      event.dataTransfer.effectAllowed = 'move'; // Allow moving the task
    });
  
    // Make each column a drop target
    document.querySelectorAll('[data-column-id]').forEach((col) => {
      col.addEventListener('dragover', (event) => {
        event.preventDefault(); // Allow dropping by preventing default behavior
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
        col.classList.add('is-drop-target'); // Add visual highlight for drop target
      });
  
      col.addEventListener('dragleave', () => {
        col.classList.remove('is-drop-target'); // Remove highlight when drag leaves
      });
  
      col.addEventListener('drop', (event) => {
        event.preventDefault(); // Prevent default to handle drop
        col.classList.remove('is-drop-target'); // Remove highlight after drop
  
        const taskId = event.dataTransfer.getData('text/plain'); // Get dragged task ID
        const toColumn = col.getAttribute('data-column-id'); // Get target column ID
        if (!taskId || !toColumn) return;
  
        onDrop?.(taskId, toColumn); // Trigger callback with task ID and target column
      });
    });
}