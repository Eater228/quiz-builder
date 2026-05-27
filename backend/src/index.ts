import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import quizRoutes from './routes/quiz.routes';
import { notFound, errorHandler } from './middleware/error.middleware';

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:3000' }));
app.use(express.json());

app.use('/quizzes', quizRoutes);
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
