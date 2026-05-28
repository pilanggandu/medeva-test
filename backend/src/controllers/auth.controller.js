import { loginUser, getUserById } from '../services/auth.service.js';

export const login = async (req, res) => {
    try {
        const { kode_auth, username, password } = req.body;
        console.log(req.body);
        if (!kode_auth || !username || !password) {
            return res.status(400).json({ message: 'Klinik ID, User ID, dan password wajib diisi' });
        }
        const result = await loginUser(kode_auth, username, password);
        if (result.error) {
            return res.status(401).json({ message: result.error });
        }
        res.json({
            token: result.token,
            user: {
                nama_lengkap: result.user.nama_lengkap,
                is_admin: result.user.is_admin,
            },
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

export const getMe = async (req, res) => {
    try {
        const user = await getUserById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
        res.json({
            user: {
                nama_lengkap: user.nama_lengkap,
                is_admin: user.is_admin,
            },
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};
