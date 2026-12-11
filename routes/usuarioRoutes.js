import express from 'express'
import usuarioRoutes from './routes/usuarioRoutes.js'

const router = express.Router()

//routing 

router.get('/', (req, res) => {
    res.send('Hola mundo')
})

router.get('/nosotros', (req, res) => {
    res.send('Sobre nosotros')
})

export default router