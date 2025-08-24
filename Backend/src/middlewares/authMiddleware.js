import jwt from "jsonwebtoken";

// Middleware يتحقق من الـ JWT
export const requireAuth = (req, res, next) => {
  try {
    // tokens بتكون في header
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // هنخزن user info في request عشان باقي الكود يستخدمها
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
