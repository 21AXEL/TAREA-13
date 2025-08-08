export default function verificaToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return next();
  }
  return res.status(401).json({ mensaje: "Token no autorizado" });
}