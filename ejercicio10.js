let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

carro.propietario.edad = 30;

console.log("Nueva edad del propietario: " + carro.propietario.edad);
