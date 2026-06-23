const express = require('express');
const clienteController = require('../controllers/cliente.controller');
const servicioController = require('../controllers/servicios.controller');
const router = express.Router();

const Producto = require('../models/Producto');

router.get('/clientes', clienteController.obtenerClientes);
router.post('/clientes', clienteController.crearCliente);
router.get('/listadoclientes', clienteController.ListadoClientes);
router.get('/', (req, res) => {
    res.render('pages/index'); 
});


router.get('/productos', async (req, res) => {
    try {
    
        const listaProductos = await Producto.find({});
        
        res.render('productos', { productos: listaProductos });
    } catch (error) {
        console.error("Error al traer los productos:", error);
        res.status(500).send("Hubo un error en el servidor");
    }
});

module.exports = router;







module.exports = router;