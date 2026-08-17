const { verifyToken } = require('../utils/jwt.js');

module.exports = async (ctx, next) => {
  try {
    const token = ctx.cookies.get('token');
    console.log("Token in middleware: ", token);

    if (!token) {
      ctx.status = 401;
      ctx.body = {
        success: false,
        message: 'Token missing'
      };
      return;
    }

    const decoded = verifyToken(token);
    console.log("Decoded JWT payload: ", decoded);

    ctx.state.user = decoded;

    await next();

  } catch (error) {
    console.error('Middleware error:', error.message);
    ctx.status = 401;
    ctx.body = {
      success: false,
      message: 'Invalid token'
    };
  }
};