import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from 'dotenv';
import User from "./models/User.js";
import KelasRuangan from "./models/KelasRuangan.js";
import Category from "./models/Category.js";
import Klinik from "./models/Klinik.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

await Promise.all([
    Klinik.deleteMany(),
    User.deleteMany(),
    KelasRuangan.deleteMany(),
    Category.deleteMany(),
]);

const klinik = await Klinik.create({
    kode_auth: 'KSN001',
    nama: 'Klinik Sjamsudin Noor',
    alamat: 'Surabaya',
});

const [admin, user] = await User.insertMany([
    { 
        id_klinik: klinik._id,
        nama_lengkap: 'Tenaga Medis',
        email: 'admin@klinik.id',
        username: 'admin',
        password_hash: await bcrypt.hash('password123', 10),
        is_admin: true
    },
    {
        id_klinik: klinik._id,
        nama_lengkap: 'User',
        email: 'user@klinik.id',
        username: 'user',
        password_hash: await bcrypt.hash('password123', 10),
        is_admin: false
    }
]);

const kelas = await KelasRuangan.insertMany([
    { id_klinik: klinik._id, nama_kelas: 'Jingga' },
    { id_klinik: klinik._id, nama_kelas: 'Ocean Blue' },
    { id_klinik: klinik._id, nama_kelas: 'Clover' },
]);

await Category.insertMany([
    { 
        id_klinik: klinik._id,
        id_kelas_ruangan: kelas[0]._id,
        nama_ruangan: 'Ruangan ABC',
        harga_ruangan: 'Rp. 500.000,00',
        jenis_kelamin: 'Semua',
        usia: 'Semua',
        penyakit: 'Non-infeksius',
        fasilitas_ruangan: ['AC', 'TV', 'Kamar Mandi'],
        is_active: true 
    },
    { 
        id_klinik: klinik._id,
        id_kelas_ruangan: kelas[1]._id,
        nama_ruangan: 'Raflesia 1',
        harga_ruangan: 'Rp. 300.000,00',
        jenis_kelamin: 'Perempuan',
        usia: 'Dewasa',
        penyakit: 'Semua',
        fasilitas_ruangan: ['AC', 'Lemari'],
        is_active: true 
    },
    { 
        id_klinik: klinik._id,
        id_kelas_ruangan: kelas[2]._id,
        nama_ruangan: 'Macaca Fascicularis',
        harga_ruangan: 'Rp. 800.000,00',
        jenis_kelamin: 'Semua',
        usia: 'Anak',
        penyakit: 'Infeksius',
        fasilitas_ruangan: ['AC', 'TV', 'Sofa'],
        is_active: true 
    },
]);

console.log('Seed selesai!');
await mongoose.disconnect();
