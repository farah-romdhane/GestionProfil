const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Token manquant"
            });
        }

        const token = authHeader.split(' ')[1];

        const decodedToken = jwt.verify(
            token,
            'PHRASE_ALEATOIRE_TRES_LONGUE'
        );

        req.auth = {
            userId: decodedToken.userId,
            isAdmin: decodedToken.isAdmin
        };

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Token invalide"
        });
    }
};