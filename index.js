require('dotenv').config();
const crypto = require('crypto');
global.crypto = crypto;
const express = require('express');
const conectarDB = require('./config/connectiondb');
const mainRoutes = require('./router/enrutamiento.router');
const path = require('path');
const productosRouter = require('./routes/productos');

const clienteController = require('./controllers/cliente.controller');
const servicioController = require('./controllers/servicios.controller');

const app = express();
const enrutamiento = require('./router/enrutamiento.router');

app.get('/', (req, res) => {
    res.render('index');
});

app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.use('/api/v1', enrutamiento);
app.use(express.json());


conectarDB();

const app = express();

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

// Usar tus rutas
app.use('/api/v1',enrutamiento);

app.get('/', (req, res) => {
  res.render('pages/index');
});
app.get('/formulario', clienteController.formulario)
app.get('/clientes', clienteController.obtenerClientes);
app.post('/clientes', clienteController.crearCliente);
app.get('/servicios', servicioController.obtenerServicios);
app.post('/servicios/seed', servicioController.insertarDatosIniciales);
app.get('/listadoclientes', clienteController.ListadoClientes);



const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto http://localhost:${PORT}/api/v1/listadoclientes`);
  console.log(`Servidor corriendo en el puerto http://localhost:${PORT}/api/v1/`);
});