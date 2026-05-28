import express from 'express';
import { auth } from '../middleware/auth.js';
import KelasRuangan from '../models/KelasRuangan.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
    try {
        const data = await KelasRuangan.find({ id_klinik: req.user.id_klinik, is_active: true }, 'nama_kelas');
        res.json(data);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
});

export default router;
