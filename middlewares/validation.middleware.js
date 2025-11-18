module.exports.validationMiddleware = {
  createTodo: async (req, res, next) => {
    console.log(req.body);
    if (!req.body?.todo)
      res.status(400).json({
        success: false,
        message: "todo is required",
      });
    else next();
  },
};
