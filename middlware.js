const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Token missing'
            })
        }

        const token = authHeader.split(' ')[1]

        const decode = jwt.verify(token, "mySecretKey")
        req.user = decode
        next()
    } catch (e) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        })
    }
}

module.exports = auth