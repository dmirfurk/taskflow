import express from 'express';
import { logger } from './middlewares/logger.js';
import taskRoutes from './routes/tasks.js';
import reportRoutes from './routes/reports.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());

app.use('/api/tasks', taskRoutes);
app.use('/api/reports', reportRoutes);

// tanımsız adresler
app.use((req, res) => {
  res.status(404).json({ error: 'Adres bulunamadı' });
});

// hatalar
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Gönderilen JSON hatalı' });
  }
  console.error(err);
  res.status(500).json({ error: 'Sunucu hatası' });
});

app.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
