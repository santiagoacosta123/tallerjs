function mostrarPropietario({ propietario: { nombre, edad } }) {
    return "Nombre: " + nombre + ", Edad: " + edad;
}

let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

console.log(mostrarPropietario(carro));
