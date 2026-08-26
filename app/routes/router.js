const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');


router.get('/', (req, res) => {

    res.render('pages/index', {
        erros: [],
        resultado: null
    });

});

router.post('/consultar',

[
    body('dia')
    .isInt({ min: 1, max: 7 })
    .withMessage('Digite um número de 1 a 7')
],

(req, res) => {

    const erros = validationResult(req);

    if (!erros.isEmpty()) {

        return res.render('pages/index', {
            erros: erros.array(),
            resultado: null
        });

    }

    const dia = Number(req.body.dia);

    let resultado;

    switch (dia) {

        case 1:
            resultado = 'Domingo';
            break;

        case 2:
            resultado = 'Segunda-feira';
            break;

        case 3:
            resultado = 'Terça-feira';
            break;

        case 4:
            resultado = 'Quarta-feira';
            break;

        case 5:
            resultado = 'Quinta-feira';
            break;

        case 6:
            resultado = 'Sexta-feira';
            break;

        case 7:
            resultado = 'Sábado';
            break;

    }

    res.render('pages/index', {
        erros: [],
        resultado
    });

});

module.exports = router;