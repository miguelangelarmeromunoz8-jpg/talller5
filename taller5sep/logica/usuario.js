// usuario.js

import { tasks, agregarTarea, eliminarTarea, cambiarEstado } from "./datos.js";
import { guardarTareas } from "./persistencia.js";

export function iniciarUI() {

    const form = document.getElementById("task-form");
    const input = document.getElementById("task-input");
    const list = document.getElementById("task-list");
    const apiButton = document.getElementById("load-api");

    function renderTasks() {
        list.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task.title;

            if (task.completed) {
                li.classList.add("completed");
            }

            li.addEventListener("click", () => {
                cambiarEstado(index);
                guardarTareas();
                renderTasks();
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "X";

            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                eliminarTarea(index);
                guardarTareas();
                renderTasks();
            });

            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const value = input.value.trim();
        if (!value) return;

        agregarTarea(value);
        input.value = "";
        guardarTareas();
        renderTasks();
    });

    apiButton.addEventListener("click", async () => {
        try {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/todos?_limit=5"
            );

            const data = await response.json();

            new Promise((resolve) => {
                setTimeout(() => resolve(data), 1000);
            }).then((apiTasks) => {

                apiTasks.forEach((t) => {
                    agregarTarea(t.title, t.completed);
                });

                guardarTareas();
                renderTasks();
            });

        } catch (error) {
            alert("Error cargando tareas");
        }
    });

    renderTasks();
}