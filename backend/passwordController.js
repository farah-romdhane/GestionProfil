exports.generatePassword = (req, res) => {
    const length = parseInt(req.params.longueur);

    if (isNaN(length) || length <= 0) {
        return res.status(400).json({
            message: "Longueur invalide"
        });
    }

    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    return res.status(200).json({
        password: password
    });
};