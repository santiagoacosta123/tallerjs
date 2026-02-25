let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

let { marca, modelo } = carro;

console.log("Marca: " + marca);
console.log("Modelo: " + modelo);
