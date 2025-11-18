module.exports.authenticationMiddleware = {
  authenticated: (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader)
      res.status(401).json({
        success: false,
        message: "unauthorized",
      });
    else next();
  },
  valilateRole: (roles) => (req, res, next) => {
    if (!roles.includes(req.headers?.role))
      res.status(401).json({
        success: false,
        message: "not permitted",
      });
    else next();
  },
};
