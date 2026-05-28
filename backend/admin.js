module.exports = (req, res, next) => {
    try {
        if (!req.auth || !req.auth.isAdmin) {
            return res.status(403).json({
                message: "Accès refusé : administrateur seulement"
            });
        }

        next();
    } catch (error) {
        return res.status(403).json({
            message: "Autorisation refusée"
        });
    }
};