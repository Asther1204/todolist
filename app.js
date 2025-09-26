function buscarTareas(palabraClave) {
  return tareas.filter(tarea => tarea.includes(palabraClave));
}
