// Cargar las variables del archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models2/Producto')

const app = express()
app.use(express.json())

// conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.log('Error al conectar a MongoDB:', error.message))


// GET 
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // Si no existe, responder con 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Si el id no tiene un formato valido, cae aqui
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

// POST 
app.post('/productos', async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que vengan todos los campos
    if (!nombre || !descripcion || precio === undefined) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        // Guardar en MongoDB 
        const nuevoProducto = await Producto.create({
            nombre: nombre,
            descripcion: descripcion,
            precio: parseFloat(precio)
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Por ejemplo, si el precio es negativo
        res.status(400).json({ mensaje: 'Datos no validos', error: error.message })
    }
})

// PUT 
app.put('/productos/:id', async (req, res) => {
    const { nombre, descripcion, precio } = req.body

    // Validar que vengan todos los campos
    if (!nombre || !descripcion || precio === undefined) {
        return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
    }

    try {
        // new: true devuelve el producto ya actualizado
        // runValidators: true aplica las validaciones del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre: nombre, descripcion: descripcion, precio: parseFloat(precio) },
            { new: true, runValidators: true }
        )

        // Si no existe responder con 404
        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id o datos no validos' })
    }
})

// DELETE 
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // Si no existe, responder con 404
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


// Usar el puerto del .env, o 3000 si no existe
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
