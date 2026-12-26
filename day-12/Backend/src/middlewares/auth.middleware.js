const jsonwebtoken = require("jsonwebtoken");
const userModel = require("../model/userModel");

async function authUser(req,res,next) {
    const token = req.cookies.Token

    if(!token) {
        return res.status(401).json({
            message: "Token not found"
        })
    }

    try {
        const decoded = jsonwebtoken.verify(
            token,
            process.env.JSON_WEB_TOKEN
        )  

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json(
            {
                message: "Invalid token"
            }
        )
        
    }

}

module.exports = { authUser }