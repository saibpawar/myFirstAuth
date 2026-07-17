import * as service from "./user.service.js"
import apiResponse from "../../common/utility/apiResponse.js"
import apiError from "../../common/utility/apiError.js"

const regCon = async (req, res) => {
    const user = await service.register(req.body);
    if(user)
    {
        apiResponse.created(res, "user created successfully :)", user);
    }
    else
    {
        apiError.badRequest();
    }
}

const loginController = async function(req, res)
{
    try
    {
        const {accessToken, refreshToken} = await service.loginService(req.bady);
        res.cookie("accessToken", accessToken, {
            httpOnly: true
        })
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true
        })
    }
    catch(e)
    {
        throw apiError.serverError();
    }
}

export {regCon, loginController};