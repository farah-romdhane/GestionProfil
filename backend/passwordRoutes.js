const express = require('express');
const router = express.Router();

const passwordController = require('./passwordController');

router.get('/motdepasse/:longueur', passwordController.generatePassword);

module.exports = router;