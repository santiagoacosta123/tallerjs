function mostrarPersona(persona) {
    console.log("Nombre: " + persona.nombre);
    console.log("Profesión: " + persona.profesion);
}

let persona = {
    nombre: "Santiago",
    edad: 23,
    profesion: "Estudiante",
    telefono: "3123456789"
};

mostrarPersona(persona);
