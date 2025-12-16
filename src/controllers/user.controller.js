import bcrypt from 'bcrypt';
import { User } from '../models/index.js';

export const create = async (req, res) => {
  try {
    const { email, name, password, confirmPassword } = req.body;

    const candidate = await User.findOne({ where: { email } });
    if (candidate) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords is not equal' });
    }

    const hashPassword = await bcrypt.hash(password, 5);
    const user = await User.create({ email, name, password: hashPassword });

    // Повертаємо створеного юзера (без пароля)
    return res.status(201).json({
      id: user.id,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: 'Error creating user' });
  }
};