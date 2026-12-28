const jsonwebtoken = require("jsonwebtoken");
const blacklist = require("../model/blacklist.model")
const redis = require("../config/cache")

async function authUser(req,res,next) {
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "Token not found"
        })
    }

    const isTokenBlackListed = await redis.get(token)

    if(isTokenBlackListed) {
        return res.status(200).json({
            message: "Invalid token"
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