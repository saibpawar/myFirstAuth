import jwt from "jsonwebtoken";

const createAccessToken = function(user)
{
    const token = jwt.sign(
    {
        id : user.id,
        roll : user.roll
    },
    process.env.JWT_ACCESS_SECRET,
    {
        expiresIn: process.env.JWT_ACCESS_TIME || "15m"
    })
    return token;
}

const createRefreshToken = function(user)
{
    const token = jwt.sign(
    {
        id : user.id,
        roll : user.roll
    },
    process.env.JWT_REFRESH_SECRET,
    {
        expiresIn: process.env.JWT_REFRESH_TIME || "7d"
    })
    return token;
}

const verifyAccessToken = function(token)
{
    try
    {
        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        return payload;
    }
    catch(err)
    {
        return null;
    }
}

const verifyRefreshToken = function(token)
{
    try
    {
        const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        return payload;
    }
    catch(err)
    {
        return null;
    }
}


export{createAccessToken, createRefreshToken, verifyAccessToken, verifyRefreshToken};