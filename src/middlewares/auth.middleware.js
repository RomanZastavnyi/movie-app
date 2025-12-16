import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    return next();
  }

  try {
    // Очікую заголовок: Authorization: <token>
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: 'Auth token is missing' });
    }

    // Розшифровуємо токен
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Додаємо дані юзера (id, email) в об'єкт запиту
    req.user = decoded;
    
    next();
  } catch (e) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};