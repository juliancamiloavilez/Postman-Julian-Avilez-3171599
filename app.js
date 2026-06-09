const express = require("express");
const app = express();

app.use(express.json());

let productos = [];

// Registrar producto
app.post("/productos", (req, res) => {
    const { nombre, precio, stock, categoria, marca } = req.body;

    if (
        !nombre ||
        !precio ||
        precio <= 0 ||
        stock < 0 ||
        !categoria ||
        !marca
    ) {
        return res.status(400).json({
            mensaje: "Datos inválidos"
        });
    }

    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        precio,
        stock,
        categoria,
        marca
    };

    productos.push(nuevoProducto);

    res.status(201).json({
        mensaje: "Producto registrado",
        producto: nuevoProducto
    });
});

// Listar productos
app.get("/productos", (req, res) => {
    res.json(productos);
});

// Consultar producto por ID
app.get("/productos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.json(producto);
});

// Buscar por nombre
app.get("/productos/buscar", (req, res) => {
    const nombre = req.query.nombre;

    const resultado = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(resultado);
});

// Buscar por categoría
app.get("/productos/categoria/:categoria", (req, res) => {
    const categoria = req.params.categoria;

    const resultado = productos.filter(
        p => p.categoria.toLowerCase() === categoria.toLowerCase()
    );

    res.json(resultado);
});

app.listen(3000, () => {
    console.log("Servidor ejecutándose en puerto 3000");
});