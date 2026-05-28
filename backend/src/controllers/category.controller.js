import {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
} from '../services/category.service.js';

export const index = async (req, res) => {
    try {
        const result = await getCategories(req.user.id_klinik, req.query);
        res.json(result);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

export const show = async (req, res) => {
    try {
        const data = await getCategoryById(req.params.id);
        if (!data) return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json(data);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

export const store = async (req, res) => {
    try {
        const data = await createCategory({ ...req.body, id_klinik: req.user.id_klinik });
        res.status(201).json(data);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
};

export const update = async (req, res) => {
    try {
        const data = await updateCategory(req.params.id, req.body);
        if (!data) return res.status(404).json({ message: 'Data tidak ditemukan' });
        res.json(data);
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};
