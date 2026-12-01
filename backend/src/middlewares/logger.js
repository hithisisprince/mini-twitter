const logger = (req, res, next) => {
    console.log(`${req.method} request made by ${req.originalUrl}`);
    next()
}

export default logger;