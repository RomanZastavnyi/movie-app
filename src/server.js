import app from './app.js';
import { connectDB } from './config/db.js';
import 'dotenv/config';

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    // Спочатку підключаємось до БД
    await connectDB();
    
    // Потім запускаємо сервер
    app.listen(PORT, () => {
      console.log(`🚀 Server started on port ${PORT}`);
    });
  } catch (e) {
    console.error(e);
  }
};

start();