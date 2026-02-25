function mostrarLibro({ titulo, autor: { nombre }, editorial: { nombreEditorial } }) {
    return "El libro '" + titulo + "' fue escrito por " + nombre + " y publicado por " + nombreEditorial + ".";
}

let libro = {
    titulo: "JavaScript Básico",
    autor: {
        nombre: "Santiago"
    },
    editorial: {
        nombreEditorial: "Editorial Code"
    }
};

console.log(mostrarLibro(libro));
