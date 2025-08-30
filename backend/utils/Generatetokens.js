
const jwt = require("jsonwebtoken")


module.exports = function generateaccesstoken(user) {
    return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "2h" })
}