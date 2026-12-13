import { protect } from '../middleware/auth.js'

// Member 3's routes call this middleware "verifyToken" — it's the same
// token-verification logic already defined once in middleware/auth.js,
// just re-exported under the name these routes expect.
export const verifyToken = protect

export function verifyAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required' })
  }
  next()
}
