import express from 'express'
import {formularioLogin, formularioRegistro} from '../Controllers/usuarioController.js'

const router = express.Router()

//routing  

router.get('/login', formularioLogin)
router.get('/registro', formularioRegistro)
    

    // .post((req, res) => {
    //     res.json({
    //         msg: 'Desde la ruta de nosotros tipo post'
    //     })
    // })

export default router