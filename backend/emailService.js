const axios = require('axios');

/*
    Service de vérification d'email via Zeruh.

    Idée :
    - on envoie l'adresse à l'API externe
    - on récupère les détails de validation
    - on retourne un résultat simple au controller
*/

exports.verifyEmail = async (email) => {
    try {
        const response = await axios.get('https://api.zeruh.com/v1/verify', {
            params: {
                api_key: '53ae378c96e22a5a4831cdb0196bb910858630679f4c3ac78e0d23158d915998',
                email_address: email
            }
        });

        console.log("Réponse Zeruh :", response.data);

        const result = response.data.result;

        const isValid =
            result &&
            result.validation_details &&
            result.validation_details.format_valid === true &&
            result.validation_details.mx_found === true &&
            result.validation_details.smtp_check === true &&
            result.status !== 'invalid';

        return {
            success: true,
            isValid: isValid,
            fullResult: result
        };
    } catch (error) {
        console.log("Erreur Zeruh :", error.response?.data || error.message);

        return {
            success: false,
            isValid: false,
            error: error.response?.data || error.message
        };
    }
};