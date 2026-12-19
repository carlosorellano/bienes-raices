// const express = require('express')//common js
import express from 'express' //es6 modules
import usuarioRoutes from './routes/usuarioRoutes.js'

//crear la app
const app = express()

//habilitar pug 
app.set('view engine', 'pug')
app.set('views', './views')

//carpeta publica
app.use(express.static('public'))

//routing
app.use( '/auth' , usuarioRoutes)

//definir puerto y arrancar el servidor 

const port = 4000
app.listen(port, () => {
    console.log(`Servidor funcionando en el puerto ${port}`)
})