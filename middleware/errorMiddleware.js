const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    message: "server error",
  });
};
export default errorMiddleware;
