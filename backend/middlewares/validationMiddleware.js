const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const { error } = schema.validate(req.body, { abortEarly: false });
      // console.error(error);
      if (error) {
        const message = error.details.map((error) => error.message);
        return res.status(400).json({
          success: false,
          message,
        });
      }
      next();
    } catch (error) {
      logger.error("validationerror:", error);
      return next(error);
    }
  };
};

export default validateRequest;
