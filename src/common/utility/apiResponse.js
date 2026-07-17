class apiResponse
{
    static ok(res, message, data)
    {
        res.status(200).json(
            {
                "message" : message,
                "data" : data
            }
        )
    }
    static created(res, message, data)
    {
        res.status(201).json(
            {
                "success" : true,
                "message" : message,
                "data" : data
            }
        )
    }
    static created(res, message, data)
    {
        res.status(201).json(
            {
                "success" : true,
                "message" : message,
                "data" : data
            }
        )
    }
    static noContent(res, message)
    {
        res.status(204).json(
            {"message" : message}
        )
    }

}

export default apiResponse;