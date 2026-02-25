let persona = {
    nombre: "Santiago",
    edad: 23,
    profesion: "Estudiante"
};
    
let { nombre: nombrePersona, edad: edadPersona } = persona;

console.log("Nombre: " + nombrePersona);
console.log("Edad: " + edadPersona);
