let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    propietario: {
        nombre: "Santiago",
        edad: 23
    }
};

// Copia superficial con spread
let copiaCarro = { 
    ...carro, 
    propietario: { ...carro.propietario } // copiamos también el objeto interno
};

// Modificar solo la propiedad interna en la copia
copiaCarro.propietario.edad = 30;

console.log("Edad original: " + carro.propietario.edad); // 23
console.log("Edad copia: " + copiaCarro.propietario.edad); // 30
