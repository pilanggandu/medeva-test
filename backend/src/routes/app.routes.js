import express from 'express';

const router = express.Router();

router.get('/health', async(req, res) => {
    res.json({ message: 'Connection OK!' })
});

export default router;