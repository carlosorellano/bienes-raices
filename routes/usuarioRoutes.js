import express from 'express'

const router = express.Router()

//routing 

router.route('/')
    .get((req, res) => {
        res.json({
            msg: 'Desde la ruta de usuarios tipo get'
        })
    })

    .post((req, res) => {
        res.json({
            msg: 'Desde la ruta de nosotros tipo post'
        })
    })

export default router