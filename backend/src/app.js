import express from 'express';
import cors from 'cors';

import appRoutes from './routes/app.routes.js';
import authRoutes from './routes/auth.routes.js';
import categoryRoutes from './routes/category.routes.js';
import classRoutes from './routes/class.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', appRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/kategori-ruangan', categoryRoutes);
app.use('/api/kelas-ruangan', classRoutes);

export default app;