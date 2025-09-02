
const jwt = require("jsonwebtoken")


module.exports = function generateRefreshtoken(user) {
    return jwt.sign(user, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "1m" })
}