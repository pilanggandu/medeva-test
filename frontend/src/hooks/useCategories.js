import { useState, useEffect, useCallback } from 'react';
import { getCategories, updateCategory } from '../services/category.api.js';

export function useCategories(perPage = 10) {
    const [data, setData] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const res = await getCategories({ page, perPage, search, status });
            setData(res.data.data);
            setTotal(res.data.total);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, [page, perPage, search, status]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleToggleStatus = async (item) => {
        if (!window.confirm(`${item.is_active ? 'Nonaktifkan' : 'Aktifkan'} kategori ini?`)) return;
        try {
            await updateCategory(item._id, { is_active: !item.is_active });
            fetchData();
        } catch {
            alert('Gagal mengubah status');
        }
    };

    return {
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
        handleToggleStatus,
    };
}
