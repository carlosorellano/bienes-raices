// const express = require('express')//common js
import express from 'express' //es6 modules

//crear la app
const app = express()

//routing


//definir puerto y arrancar el servidor 

const port = 4000
app.listen(port, () => {
    console.log(`Servidor funcionando en el puerto ${port}`)
})