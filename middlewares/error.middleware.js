export const errorMiddleware = (err, req, res, next) => {
  const status = err.status;
  const message = err.message;

  res.status(status).json({
    success: false,
    message,
  });
};
