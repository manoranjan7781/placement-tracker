import express from 'express';
import cors from 'cors';
import applications from './routes/applications.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb', strict: false }));
app.use('/api/applications', applications);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 forwards rejected promises from async routes to this handler
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') });
  }
  if (err.name === 'CastError') return res.status(400).json({ message: `Invalid ${err.path}` });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Something went wrong on the server' : err.message });
});

export default app;
