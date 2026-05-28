import { useEffect, useState } from 'react';
import { getCategoryById, getClass } from '../services/category.api.js';
import CategoryContent from './CategoryContent.jsx';

const FASILITAS_LIST = ['AC', 'TV', 'WiFi', 'Kulkas', 'Lemari', 'Sofa', 'Kamar Mandi', 'Dispenser', 'Bed', 'Kursi'];

export default function CategoryForm({ editId, onSuccess, onCancel, onRefresh }) {
    const isEdit = Boolean(editId);
    const [kelasList, setKelasList] = useState([]);
    const [fasilitas, setFasilitas] = useState([]);
    const [defaults, setDefaults] = useState(null);

    useEffect(() => {
        if (editId) {
            Promise.all([getClass(), getCategoryById(editId)])
                .then(([kelasRes, categoryRes]) => {
                    const d = categoryRes.data;
                    setKelasList(kelasRes.data);
                    setFasilitas(d.fasilitas_ruangan || []);
                    setDefaults({
                        nama_ruangan: d.nama_ruangan,
                        id_kelas_ruangan: d.id_kelas_ruangan?._id || d.id_kelas_ruangan,
                        harga_ruangan: d.harga_ruangan,
                        jenis_kelamin: d.jenis_kelamin || 'Semua',
                        usia: d.usia || 'Semua',
                        penyakit: d.penyakit || 'Semua',
                        is_active: d.is_active ?? true,
                    });
                })
                .catch(console.error);
        } else {
            getClass().then(res => setKelasList(res.data)).catch(console.error);
            setDefaults({ jenis_kelamin: 'Semua', usia: 'Semua', penyakit: 'Semua' });
        }
    }, [editId]);

    if (!defaults) return <p className="text-sm text-gray-400 py-6 text-center">Memuat...</p>;

    return (
        <CategoryContent
            isEdit={isEdit}
            editId={editId}
            defaults={defaults}
            kelasList={kelasList}
            fasilitas={fasilitas}
            setFasilitas={setFasilitas}
            onSuccess={onSuccess}
            onCancel={onCancel}
            onRefresh={onRefresh}
        />
    );
}




