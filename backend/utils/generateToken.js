import jwt from 'jsonwebtoken';

const generateToken = (res, userId, role) =>{
    const token = jwt.sign(
        {id: userId, role: role},
        process.env.JWT_SECRET,{
            expiresIn: "24h"
        }
    );

    res.cookie("jwt", token, {
        httpOnly: true,
        secure:process.env.NODE_ENV === "production",
        sameSite: Strict,
        maxAge: 30 * 24 * 60 * 60 * 1000
    });
    return token;
} 


export default generateToken;