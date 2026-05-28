import Category from '../models/Category.js';

export const getCategories = async (id_klinik, { page = 1, perPage = 10, search = '', status }) => {
    const query = { id_klinik };
    if (search) query.nama_ruangan = { $regex: search, $options: 'i' };
    if (status === 'aktif') query.is_active = true;
    if (status === 'non-aktif') query.is_active = false;

    const total = await Category.countDocuments(query);
    const data = await Category.find(query)
        .populate('id_kelas_ruangan', 'nama_kelas')
        .skip((page - 1) * Number(perPage))
        .limit(Number(perPage));

    return { data, total, page: Number(page), perPage: Number(perPage) };
};

export const getCategoryById = async (id) => {
    return await Category.findById(id).populate('id_kelas_ruangan', 'nama_kelas');
};

export const createCategory = async (data) => {
    return await Category.create(data);
};

export const updateCategory = async (id, data) => {
    return await Category.findByIdAndUpdate(id, data, { new: true });
};
