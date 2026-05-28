const User = require('./user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const emailService = require('./emailService');


// =======================
// CREATE USER (POST /profils)
// =======================
exports.createUser = async (req, res, next) => {
    try {
        const existingUser = await User.findOne({ email: req.body.email });

        if (existingUser) {
            return res.status(400).json({
                message: "Cette adresse courriel est déjà utilisée"
            });
        }

        const verification = await emailService.verifyEmail(req.body.email);

        if (!verification.success) {
            return res.status(500).json({
                message: "Impossible de vérifier le courriel pour le moment"
            });
        }

        if (!verification.isValid) {
            return res.status(400).json({
                message: "Adresse courriel invalide ou non délivrable"
            });
        }

        const hash = await bcrypt.hash(req.body.password, 10);

        const user = new User({
            pseudo: req.body.pseudo,
            email: req.body.email,
            password: hash,
            isAdmin: req.body.isAdmin || false
        });

        await user.save();

        return res.status(201).json({
            message: "Utilisateur créé !"
        });

    } catch (error) {
        return res.status(500).json({ error });
    }
};


// =======================
// LOGIN (POST /login)
// =======================
exports.login = (req, res, next) => {
    User.findOne({ email: req.body.email })
        .then(user => {
            if (!user) {
                return res.status(401).json({ message: 'Utilisateur non trouvé' });
            }

            bcrypt.compare(req.body.password, user.password)
                .then(valid => {
                    if (!valid) {
                        return res.status(401).json({ message: 'Mot de passe incorrect' });
                    }

                    res.status(200).json({
                        token: jwt.sign(
                            {
                                userId: user._id,
                                isAdmin: user.isAdmin
                            },
                            'PHRASE_ALEATOIRE_TRES_LONGUE',
                            { expiresIn: '24h' }
                        ),
                        user: {
                            id: user._id,
                            pseudo: user.pseudo,
                            email: user.email,
                            isAdmin: user.isAdmin
                        }
                    });
                })
                .catch(error => res.status(500).json({ error }));
        })
        .catch(error => res.status(500).json({ error }));
};


// =======================
// GET ALL USERS (admin)
// =======================
exports.getAllUsers = (req, res, next) => {
    User.find()
        .select('-password')
        .then(users => res.status(200).json(users))
        .catch(error => res.status(500).json({ error }));
};


// =======================
// GET ONE USER
// =======================
exports.getUser = (req, res, next) => {
    User.findById(req.params.id)
        .select('-password')
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: "Utilisateur non trouvé" });
            }

            if (!req.auth.isAdmin && req.auth.userId !== req.params.id) {
                return res.status(403).json({ message: "Accès refusé" });
            }

            res.status(200).json(user);
        })
        .catch(error => res.status(500).json({ error }));
};


// =======================
// UPDATE USER
// =======================
exports.updateUser = async (req, res, next) => {
    try {
        // Vérifier les droits
        if (!req.auth.isAdmin && req.auth.userId !== req.params.id) {
            return res.status(403).json({ message: "Accès refusé" });
        }

        // Récupérer l'utilisateur actuel
        const userToUpdate = await User.findById(req.params.id);

        if (!userToUpdate) {
            return res.status(404).json({ message: "Utilisateur non trouvé" });
        }

        // Objet contenant seulement les champs à modifier
        const updateData = {};

        // Modification du pseudo
        if (req.body.pseudo !== undefined) {
            updateData.pseudo = req.body.pseudo;
        }

        // Modification de l'email
        if (req.body.email !== undefined && req.body.email !== userToUpdate.email) {
            // Vérifier si l'email est déjà utilisé par un autre compte
            const existingUser = await User.findOne({ email: req.body.email });

            if (existingUser) {
                return res.status(400).json({
                    message: "Cette adresse courriel est déjà utilisée"
                });
            }

            // Vérifier si l'email existe réellement via l'API
            const verification = await emailService.verifyEmail(req.body.email);

            if (!verification.success) {
                return res.status(500).json({
                    message: "Impossible de vérifier le courriel pour le moment"
                });
            }

            if (!verification.isValid) {
                return res.status(400).json({
                    message: "Adresse courriel invalide ou non délivrable"
                });
            }

            updateData.email = req.body.email;
        }

        // Modification du mot de passe
        if (req.body.password !== undefined && req.body.password.trim() !== "") {
            const hash = await bcrypt.hash(req.body.password, 10);
            updateData.password = hash;
        }

        // Seul l'admin peut modifier isAdmin
        if (req.auth.isAdmin && req.body.isAdmin !== undefined) {
            updateData.isAdmin = req.body.isAdmin;
        }

        await User.findByIdAndUpdate(req.params.id, updateData);

        return res.status(200).json({
            message: "Utilisateur modifié"
        });

    } catch (error) {
        return res.status(500).json({ error });
    }
};


// =======================
// DELETE USER (admin)
// =======================
exports.deleteUser = (req, res, next) => {
    User.findByIdAndDelete(req.params.id)
        .then(() => res.status(200).json({ message: "Utilisateur supprimé" }))
        .catch(error => res.status(500).json({ error }));
};