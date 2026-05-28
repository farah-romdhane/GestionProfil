const express = require('express');
const mongoose = require('mongoose');
const app = express();
// const routesProduits = require('./routeur');
const routesUser = require('./userRoutes');
const passwordRoutes = require('./passwordRoutes'); // ajoute par Enzo

mongoose.connect('mongodb+srv://hamzaaqel_db_user:9W6uHUkpaWI8RmEY@projet3225-cluster.toxwzlg.mongodb.net/?appName=projet3225-cluster')
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Connexion à MongoDB échouée !' + error));

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    next();
});

// app.use('/product', routesProduits); // à modifier par 
app.use('/profils', routesUser);
app.use('/', passwordRoutes); // ajoute par Enzo

module.exports = app;
