const mongoose = require('mongoose')

// Schema del producto: define que campos tiene y sus validaciones
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true, min: 0 } // min: 0 = no puede ser negativo
})

// Exportar el modelo para usarlo en app.js
module.exports = mongoose.model('Producto', productoSchema)
