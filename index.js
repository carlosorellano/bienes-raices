const express = require('express')

//crear la app
const app = express()

//definir puerto y arrancar el servidor 

const port = 3000
app.listen(port, () => {
    console.log(`Servidor funcionando en el puerto ${port}`)
})