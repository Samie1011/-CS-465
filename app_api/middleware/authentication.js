
const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const authorization = req.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({
      message: 'Authentication token required'
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      { algorithms: ['HS256'] }
    );

    if (!decoded.sub) {
      return res.status(401).json({
        message: 'Invalid authentication token'
      });
    }

    req.auth = decoded;
    next();

  } catch (err) {
    return res.status(401).json({
      message: 'Invalid or expired authentication token'
    });
  }
};

module.exports = requireAuth;
