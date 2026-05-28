import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { useCategories } from '../hooks/useCategories.js';
import Layout from '../components/Layout.jsx';
import CategoryForm from '../components/CategoryForm.jsx';
import { Search, ArrowRight } from 'lucide-react';

export default function CategoryPage() {
    const { isAdmin } = useAuth();
    const [selectedId, setSelectedId] = useState(null); // null=closed, 'new'=add, id=edit

    const perPage = 10;
    const {
        data,
        total,
        page,
        setPage,
        search,
        setSearch,
        status,
        setStatus,
        loading,
        fetchData,
    } = useCategories(perPage);

    const handleFormSuccess = () => {
        setSelectedId(null);
        fetchData();
    };

    const totalPages = Math.ceil(total / perPage);

    return (
        <Layout>
            <p className="text-xs text-gray-900 mb-2 mt-12" />

            <div className="flex gap-4 h-full">

                <div className="w-full md:w-80 lg:w-96 bg-white flex flex-col">
                    <div className="p-4 border-b">
                        <div className="flex justify-between items-center mb-3">
                            <h2 className="font-bold text-sm text-gray-800">Kategori Ruangan</h2>
                            {isAdmin && (
                                <button onClick={() => setSelectedId('new')}
                                    className="bg-primary text-white text-xs px-3 py-1.5 rounded-lg hover:bg-blue-500">
                                    Tambah
                                </button>
                            )}
                        </div>

                        <div className="mb-3">
                            <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs font-medium">
                                {[{ label: 'Semua', val: '' }, { label: 'Aktif', val: 'aktif' }, { label: 'Non-Aktif', val: 'non-aktif' }].map(s => (
                                    <button key={s.val} onClick={() => { setStatus(s.val); setPage(1); }}
                                        className={`flex-1 py-1.5 transition
                                            ${status === s.val ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <input
                                value={search}
                                onChange={e => { setSearch(e.target.value); setPage(1); }}
                                placeholder="Cari nama ruangan..."
                                className="w-full border border-gray-200 rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            <Search size={14} className="absolute right-3 top-2.5 text-gray-400" />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                        {loading ? (
                            <p className="text-center text-gray-400 py-10 text-sm">Memuat...</p>
                        ) : data.length === 0 ? (
                            <p className="text-center text-gray-400 py-10 text-sm">Tidak ada data</p>
                        ) : data.map((item, i) => (
                            <div key={item._id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition">
                                <span className="text-xs text-gray-400 w-5">
                                    {(page - 1) * perPage + i + 1}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                        <span className="font-semibold text-sm text-gray-800">{item.nama_ruangan}</span>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-medium
                                            ${item.is_active ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {item.is_active ? 'Aktif' : 'Non-Aktif'}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-400">Kelas: {item.id_kelas_ruangan?.nama_kelas || '-'}</p>
                                    <p className="text-xs text-gray-400">Jenis Kelamin: {item.jenis_kelamin || '-'} · Usia: {item.usia || '-'}</p>
                                    <p className="text-xs text-gray-400">Penyakit: {item.penyakit || '-'}</p>
                                </div>
                                {isAdmin && (
                                    <button onClick={() => setSelectedId(item._id)} className="text-white">
                                        <div className="w-8 h-8 bg-primary rounded-full flex justify-center items-center hover:bg-blue-500">
                                            <ArrowRight size={18} />
                                        </div>
                                    </button>

                                )}
                            </div>
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2 p-3 border-t">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="px-2 py-1 border rounded text-xs disabled:opacity-40 hover:bg-gray-50">←</button>
                            <span className="text-xs text-gray-500">{page} / {totalPages}</span>
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                className="px-2 py-1 border rounded text-xs disabled:opacity-40 hover:bg-gray-50">→</button>
                        </div>
                    )}
                </div>

                {selectedId !== null && (
                    <div className="hidden md:flex flex-1 bg-white overflow-hidden">
                        <div className="w-full overflow-y-auto p-6">
                            <CategoryForm
                                key={selectedId}
                                editId={selectedId === 'new' ? null : selectedId}
                                onSuccess={handleFormSuccess}
                                onCancel={() => setSelectedId(null)}
                                onRefresh={fetchData}
                            />
                        </div>
                    </div>
                )}

            </div>
        </Layout>
    );
}


