import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { categorySchema } from '../validations/categorySchema.js';
import { createCategory, updateCategory } from '../services/category.api.js';
import { Package2 } from 'lucide-react';

const FASILITAS_LIST = ['AC', 'TV', 'WiFi', 'Kulkas', 'Lemari', 'Sofa', 'Kamar Mandi', 'Dispenser', 'Bed', 'Kursi'];

export default function CategoryContent({ isEdit, editId, defaults, kelasList, fasilitas, setFasilitas, onSuccess, onCancel, onRefresh }) {
    const [isActive, setIsActive] = useState(defaults.is_active ?? true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(categorySchema),
        defaultValues: defaults,
    });

    const toggleFasilitas = (item) =>
        setFasilitas(prev => prev.includes(item) ? prev.filter(f => f !== item) : [...prev, item]);

    const handleConfirmToggle = async () => {
        setConfirming(true);
        try {
            const newVal = !isActive;
            await updateCategory(editId, { is_active: newVal });
            setIsActive(newVal);
            setShowConfirm(false);
            onRefresh?.();
        } catch (e) {
            alert(e.response?.data?.message || 'Gagal mengubah status');
        } finally {
            setConfirming(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            const payload = { ...data, fasilitas_ruangan: fasilitas, is_active: isActive };
            if (isEdit) await updateCategory(editId, payload);
            else await createCategory(payload);
            onSuccess();
        } catch (e) {
            alert(e.response?.data?.message || 'Terjadi kesalahan');
        }
    };

    const classInput = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';
    const classLabel = 'block text-xs font-medium text-gray-600 mb-1';
    const classError = 'text-red-500 text-xs mt-1';

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">{isEdit ? 'Edit' : 'Tambah'} Kategori Ruangan</h3>
                {isEdit && (
                    <button type="button" onClick={() => setShowConfirm(true)}
                        className="flex gap-2 text-xs px-3 py-1.5 rounded-sm font-medium border transition border-gray-600 text-gray-900 hover:bg-gray-100">
                        <Package2 size={18} />
                        {isActive ? 'Non-Aktifkan' : 'Aktifkan'}
                    </button>
                )}
            </div>

            <div>
                <label className={classLabel}>Nama / Nomor Ruangan *</label>
                <input {...register('nama_ruangan')} placeholder="Nama Ruangan" className={classInput} />
                {errors.nama_ruangan && <p className={classError}>{errors.nama_ruangan.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className={classLabel}>Kelas *</label>
                    <select {...register('id_kelas_ruangan')} className={classInput}>
                        <option value="">-- Pilih Kelas --</option>
                        {kelasList.map(k => <option key={k._id} value={k._id}>{k.nama_kelas}</option>)}
                    </select>
                    {errors.id_kelas_ruangan && <p className={classError}>{errors.id_kelas_ruangan.message}</p>}
                </div>
                <div>
                    <label className={classLabel}>Harga *</label>
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                        <span className="px-3 py-2 bg-gray-50 text-sm text-gray-500 border-r border-gray-300">Rp</span>
                        <input {...register('harga_ruangan')} placeholder="0" className="flex-1 px-3 py-2 text-sm outline-none" />
                    </div>
                    {errors.harga_ruangan && <p className={classError}>{errors.harga_ruangan.message}</p>}
                </div>
            </div>

            <div>
                <label className={classLabel}>Fasilitas</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {FASILITAS_LIST.map(fasilitas_name => (
                        <label key={fasilitas_name} className="flex items-center gap-2 text-xs cursor-pointer">
                            <input type="checkbox" checked={fasilitas.includes(fasilitas_name)}
                                onChange={() => toggleFasilitas(fasilitas_name)} className="accent-blue-600" />
                            {fasilitas_name}
                        </label>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
                {[
                    { label: 'Jenis Kelamin', name: 'jenis_kelamin', options: ['Semua', 'Laki-laki', 'Perempuan'] },
                    { label: 'Usia', name: 'usia', options: ['Semua', 'Anak', 'Dewasa'] },
                    { label: 'Penyakit', name: 'penyakit', options: ['Semua', 'Infeksius', 'Non-infeksius'] },
                ].map(({ label, name, options }) => (
                    <div key={name}>
                        <label className={classLabel}>{label}</label>
                        <div className="flex gap-4">
                            {options.map(v => (
                                <label key={v} className="flex items-center gap-1.5 text-sm cursor-pointer">
                                    <input type="radio" value={v} {...register(name)} className="accent-blue-600" /> {v}
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t">
                {onCancel && (
                    <button type="button" onClick={onCancel}
                        className="px-5 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">
                        Batal
                    </button>
                )}
                <button type="submit" disabled={isSubmitting}
                    className="px-5 py-2 bg-primary text-white rounded-lg text-sm hover:bg-blue-500 disabled:opacity-60">
                    {isSubmitting ? 'Menyimpan...' : 'Simpan'}
                </button>
            </div>

            {showConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white rounded-sm shadow-xl p-6 w-80">
                        <h4 className="font-semibold text-sm text-gray-800 mb-2">Konfirmasi Status</h4>
                        <p className="text-xs text-gray-600 mb-5">
                            {isActive
                                ? 'Apakah Anda yakin ingin menonaktifkan kategori ?'
                                : 'Apakah Anda yakin ingin mengaktifkan kategori ?'}
                        </p>
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setShowConfirm(false)}
                                className="px-4 py-2 border border-red-600 rounded-sm text-xs text-red-600 hover:bg-red-50">
                                Batal
                            </button>
                            <button type="button" onClick={handleConfirmToggle} disabled={confirming}
                                className="px-4 py-2 bg-primary text-white rounded-sm text-xs hover:bg-blue-500 disabled:opacity-60">
                                {confirming ? 'Menyimpan...' : 'Ya'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
}
