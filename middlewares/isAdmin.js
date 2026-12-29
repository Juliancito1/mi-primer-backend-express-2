export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin'){
    return res.status(403).json({
      mensaje: 'Acceso denegado: Se requiere rol de administrador'
    });
  }
  next();
}