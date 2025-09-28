
import jwt from "jsonwebtoken";
export function signToken(payload){ return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" }); }
export function verifyAuth(req){
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if(!token) return null;
  try { return jwt.verify(token, process.env.JWT_SECRET); } catch(e){ return null; }
}
