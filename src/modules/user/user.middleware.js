import apiError from "../../common/utility/apiError.js"


const isValidRegister = function(req, res, next)
{
    const data = req.body;

    if(!data.hasOwnProperty("fname") || data["fname"].length < 2 || data["fname"].length > 50)
    {
        throw apiError.badRequest("wrong fname ???");
    }
    else if(!data.hasOwnProperty("lname") || data["lname"].length < 2 || data["lname"].length > 50)
    {
        throw apiError.badRequest("wrong lname");
    }
    else if(!data.hasOwnProperty("email") || data["email"].length < 5 || data["email"].length > 200 || !data["email"].includes("@"))
    {
        throw apiError.badRequest("wrong email");
    }
    else if(!data.hasOwnProperty("password") || data["password"].length < 8 || data["password"].length > 200)
    {
        throw apiError.badRequest("wrong password");
    }
    else if(!data.hasOwnProperty("phone") || data["phone"].length !== 10)
    {
        throw apiError.badRequest("wrong Phone no.");
    }
    else if(!data.hasOwnProperty("role"))
    {
        throw apiError.badRequest("no role...");
    }
    else if(Object.entries(data).length !== 6)
    {
        throw apiError.badRequest();
    }

    req.bady = data;
    next()
}


const isValidLogin = function(req, res, next)
{
    const data = req.bady;
    if(!data.hasOwnProperty("email") || data["email"].length < 5 || data["email"].length > 200 || !data["email"].includes("@"))
    {
        throw apiError.badRequest("wrong email");
    }
    else if(!data.hasOwnProperty("password") || data["password"].length < 8 || data["password"].length > 200)
    {
        throw apiError.badRequest("wrong password");
    }
    else if(Object.entries(data).length !== 6)
    {
        throw apiError.badRequest();
    }

    req.bady = data;
    next();
}

export {isValidRegister, isValidLogin};