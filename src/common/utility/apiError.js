class apiError extends Error
{
    constructor(message , statusCode)
    {
        super(message);
        this.statusCode = statusCode;
        Error.captureStackTrace(this, this.constructor);
    }

    static badRequest(message = "Bad Request !!!")
    {
        return new apiError(message, 400);
    }
    static unauthorized(message = "Unauthorized")
    {
        return new apiError(message, 401);
    }
    static forbidden(message = "Forbidden")
    {
        return new apiError(message, 403);
    }
    static conflict(message = "Conflict")
    {
        return new apiError(message, 409);
    }
    static serverError(message = "internal server error occured")
    {
        return new apiError(message, 500);
    }
}

export default apiError;