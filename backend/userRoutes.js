const express = require('express');
const router = express.Router();

const userCtrl = require('./userController');
const auth = require('./auth');
const admin = require('./admin');


// =======================
// PUBLIC ROUTES
// =======================

// CREATE USER → POST /profils
router.post('/', userCtrl.createUser);

// LOGIN → POST /profils/login
router.post('/login', userCtrl.login);


// =======================
// PROTECTED ROUTES
// =======================

// GET ALL USERS → GET /profils (admin)
router.get('/', auth, admin, userCtrl.getAllUsers);

// GET ONE USER → GET /profils/:id
router.get('/:id', auth, userCtrl.getUser);

// UPDATE USER → PUT /profils/:id
router.put('/:id', auth, userCtrl.updateUser);

// DELETE USER → DELETE /profils/:id (admin)
router.delete('/:id', auth, admin, userCtrl.deleteUser);


module.exports = router;