let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

let { propietario: { nombre, edad } } = carro;

console.log("Nombre: " + nombre);
console.log("Edad: " + edad);