// persistencia.js

import { tasks } from "./datos.js";

export function guardarTareas() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

export function cargarTareas() {
    const data = localStorage.getItem("tasks");
    if (data) {
        const parsed = JSON.parse(data);
        parsed.forEach(t => tasks.push(t));
    }
}