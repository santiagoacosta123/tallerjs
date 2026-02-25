let persona = {
    nombre: "Santiago",
    edad: 23,
    profesion: "Estudiante"
};
let copiaPersona = { ...persona };

// Cambiar una propiedad en la copia
copiaPersona.edad = 30;

console.log("Original: " + persona.edad); 
console.log("Copia: " + copiaPersona.edad); 