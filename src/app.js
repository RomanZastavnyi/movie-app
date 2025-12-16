import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

// Імпорти роутів
import userRoutes from './routes/user.routes.js';
import sessionRoutes from './routes/session.routes.js';
import movieRoutes from './routes/movie.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Монтування маршрутів згідно з ТЗ
app.use('/api/users', userRoutes);       // -> http://localhost:8000/api/users
app.use('/api/sessions', sessionRoutes); // -> http://localhost:8000/api/sessions
app.use('/api/movies', movieRoutes);     // -> http://localhost:8000/api/movies

// Тестовий рут
app.get('/', (req, res) => {
  res.json({ message: 'Movie API is running' });
});

export default app;