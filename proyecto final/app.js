let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

const URL_CARRERAS = "https://tu-usuario.mockable.io/carreras";

async function cargarCarreras() {
    const select = document.getElementById("carrera");

    try {
        const res = await fetch(URL_CARRERAS);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!data.carreras) throw new Error();

        data.carreras.forEach(c => {
            let option = document.createElement("option");
            option.value = c;
            option.textContent = c;
            select.appendChild(option);
        });

    } catch (error) {
        const carrerasLocales = [
            "Ingeniería de Sistemas",
            "Administración",
            "Contaduría",
            "Medicina",
            "Derecho",
            "Arquitectura"
        ];

        carrerasLocales.forEach(c => {
            let option = document.createElement("option");
            option.value = c;
            option.textContent = c;
            select.appendChild(option);
        });
    }
}

cargarCarreras();

function mostrarCrear() {
    document.getElementById("seccion-crear").classList.remove("ocultar");
    document.getElementById("seccion-listar").classList.add("ocultar");
}

function mostrarListar() {
    document.getElementById("seccion-listar").classList.remove("ocultar");
    document.getElementById("seccion-crear").classList.add("ocultar");
    listarEstudiantes();
}

document.getElementById("form-crear").addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevo = {
        nombres: document.getElementById("nombres").value,
        apellidos: document.getElementById("apellidos").value,
        edad: document.getElementById("edad").value,
        carrera: document.getElementById("carrera").value,
        estrato: document.getElementById("estrato").value
    };

    estudiantes.push(nuevo);

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

    alert("Estudiante creado");
    e.target.reset();
});

function listarEstudiantes() {
    const tbody = document.getElementById("tabla-estudiantes");
    tbody.innerHTML = "";

    estudiantes.forEach((est, id) => {
        let fila = `
            <tr>
                <td>${id}</td>
                <td>${est.nombres}</td>
                <td>${est.apellidos}</td>
                <td>${est.edad}</td>
                <td>${est.carrera}</td>
                <td>${est.estrato}</td>
                <td>
                    <button onclick="eliminar(${id})">Eliminar</button>
                    <button onclick="editar(${id})">Editar</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

function eliminar(id) {
    estudiantes.splice(id, 1);
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    listarEstudiantes();
}

function editar(id) {
    let est = estudiantes[id];

    let nuevoNombre = prompt("Nuevo nombre:", est.nombres);
    let nuevoApellido = prompt("Nuevo apellido:", est.apellidos);
    let nuevaEdad = prompt("Nueva edad:", est.edad);
    let nuevoEstrato = prompt("Nuevo estrato:", est.estrato);

    if (!nuevoNombre || !nuevoApellido || !nuevaEdad || !nuevoEstrato) {
        alert("Edición cancelada.");
        return;
    }

    estudiantes[id] = {
        ...est,
        nombres: nuevoNombre,
        apellidos: nuevoApellido,
        edad: nuevaEdad,
        estrato: nuevoEstrato
    };

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
    listarEstudiantes();
}

