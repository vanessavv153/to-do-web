// === feature/add-task ===
function addTask(text) {
  if (!text || !text.trim()) return;
  // insertamos al inicio (más reciente arriba)
  tasks.unshift({ text: text.trim(), done: false });
  save();
  renderTasks();
}

// Listener del formulario (añadir tarea)
if (form) {
  // remover listeners previos por seguridad (evita duplicar si pegas varias veces)
  form.removeEventListener('submit', __addSubmitHandler);
  function __addSubmitHandler(e) {
    e.preventDefault();
    addTask(input.value);
    input.value = '';
    input.focus();
  }
  form.addEventListener('submit', __addSubmitHandler);
}
// === feature/delete-complete-task ===
function toggleDone(index) {
  if (tasks[index]) {
    tasks[index].done = !tasks[index].done;
    save();
    renderTasks();
  }
}

function deleteTask(index) {
  if (typeof index === 'number' && tasks[index]) {
    // confirm opcional
    const ok = confirm('¿Eliminar esta tarea?');
    if (!ok) return;
    tasks.splice(index, 1);
    save();
    renderTasks();
  }
}

function editTask(index) {
  if (!tasks[index]) return;
  const newText = prompt('Editar tarea:', tasks[index].text);
  if (newText === null) return; // canceló
  tasks[index].text = newText.trim();
  save();
  renderTasks();
}

// Listener delegado en la lista para acciones (completar, editar, eliminar)
if (list) {
  list.removeEventListener('click', __listClickHandler);
  function __listClickHandler(e) {
    const idx = e.target.dataset.index;
    if (e.target.classList.contains('complete-btn')) {
      toggleDone(Number(idx));
    } else if (e.target.classList.contains('delete-btn')) {
      deleteTask(Number(idx));
    } else if (e.target.classList.contains('edit-btn')) {
      editTask(Number(idx));
    }
  }
  list.addEventListener('click', __listClickHandler);
}