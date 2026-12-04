
const tarea = document.querySelector("#tarea");
const agregar = document.querySelector("#agregar");
const listaTareas = document.querySelector("#lista-tareas");
const error = document.querySelector("#error");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");

const barraProgreso = document.querySelector("#barra-progreso");
const porcentaje = document.querySelector("#porcentaje");

const mensajeVacio = document.createElement("p");

mensajeVacio.textContent = "No hay tareas registradas";

listaTareas.append(mensajeVacio);


function agregarTarea() {

    const texto = tarea.value.trim();

    if (texto === "") {
        error.textContent = "Debes escribir una tarea";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");

    if (mensajeVacio.parentElement) {
    mensajeVacio.remove();
}

    const textoTarea = document.createElement("span");
    textoTarea.textContent = texto;

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("completar");

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("eliminar");

    li.append(textoTarea);
    li.append(botonCompletar);
    li.append(botonEliminar);

    listaTareas.append(li);

    actualizarProgreso();

    tarea.value = "";
}

agregar.addEventListener("click", agregarTarea);

tarea.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        agregarTarea();
    }

});


listaTareas.addEventListener("click", function(event) {

    const boton = event.target;
    const li = boton.parentElement;

   
if (boton.classList.contains("completar")) {

    li.classList.toggle("completada");

    if (li.classList.contains("completada")) {
        boton.textContent = "Desmarcar";
    } else {
        boton.textContent = "Completar";
    }

    actualizarProgreso();

}


    if (boton.classList.contains("eliminar")) {

        li.remove();

        actualizarProgreso();

    }

});


function actualizarProgreso() {

    const todasLasTareas = listaTareas.querySelectorAll("li");
    const tareasCompletadas = listaTareas.querySelectorAll(".completada");

    const cantidadTotal = todasLasTareas.length;
    if (cantidadTotal === 0) {
    listaTareas.append(mensajeVacio);
}

    const cantidadCompletadas = tareasCompletadas.length;
    const cantidadPendientes = cantidadTotal - cantidadCompletadas;

    total.textContent = cantidadTotal;
    completadas.textContent = cantidadCompletadas;
    pendientes.textContent = cantidadPendientes;

    let progreso = 0;

    if (cantidadTotal > 0) {
        progreso = Math.round((cantidadCompletadas / cantidadTotal) * 100);
    }

    barraProgreso.style.width = progreso + "%";
    porcentaje.textContent = progreso + " % completado";
}

