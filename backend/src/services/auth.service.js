import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Klinik from '../models/Klinik.js';

export const loginUser = async (kode_auth, username, password) => {
    console.log(kode_auth, username, password);
    const klinik = await Klinik.findOne({ kode_auth: kode_auth });
    if (!klinik) return { error: 'Klinik ID tidak ditemukan' };

    const user = await User.findOne({ username, id_klinik: klinik._id });
    console.log(user);
    if (!user) return { error: 'User tidak ditemukan' };

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return { error: 'Password tidak cocok' };

    const token = jwt.sign(
        {
            id: user._id,
            id_klinik: user.id_klinik,
            is_admin: user.is_admin,
            nama_lengkap: user.nama_lengkap,
            nama_klinik: klinik.nama,
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );

    return { token, user };
};

export const getUserById = async (id) => {
    return await User.findById(id);
};
