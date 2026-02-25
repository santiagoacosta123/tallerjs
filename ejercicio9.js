function mostrarCarro(carro) {
    console.log("Marca: " + carro.marca);
    console.log("Propietario: " + carro.propietario.nombre);
}

let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

mostrarCarro(carro);
