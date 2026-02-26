// datos.js

export let tasks = [];

export function agregarTarea(title, completed = false) {
    tasks.push({ title, completed });
}

export function eliminarTarea(index) {
    tasks.splice(index, 1);
}

export function cambiarEstado(index) {
    tasks[index].completed = !tasks[index].completed;
}