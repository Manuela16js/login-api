// Importamos la librería express
const express = require('express');

// Creamos la aplicación
const app = express();

// Middleware para poder leer datos en formato JSON
app.use(express.json());

// Usuario y contraseña de prueba
const usuarioCorrecto = "admin";
const passwordCorrecto = "1234";

// Ruta para iniciar sesión
app.post('/login', (req, res) => {

    // Extraemos los datos enviados desde el cliente
    const { usuario, password } = req.body;

    // Validamos las credenciales
    if (usuario === usuarioCorrecto && password === passwordCorrecto) {
        res.json({ mensaje: "Autenticación satisfactoria" });
    } else {
        res.status(401).json({ mensaje: "Error en la autenticación" });
    }
});

// Definimos el puerto
const PORT = 3000;

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});