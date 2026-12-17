import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
  const token = req?.cookies?.token;

  if (!token) {
    return res.status(401).json({
      mensaje: 'No autorizado: Token faltante'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      mensaje: 'No autorizado: Token inválido'
    });
  }


}