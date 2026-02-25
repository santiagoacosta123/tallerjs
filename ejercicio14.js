function mostrarPersona({ nombre, edad }) {
    console.log("Nombre: " + nombre);
    console.log("Edad: " + edad);
}

let persona = {
    nombre: "Santiago",
    edad: 23,
    profesion: "Estudiante"
};

mostrarPersona(persona);
