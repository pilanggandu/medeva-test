import * as yup from 'yup';

export const loginSchema = yup.object({
    kode_auth: yup.string().required('Klinik ID wajib diisi'),
    username: yup.string().required('User ID wajib diisi').max(20),
    password: yup.string().required('Password wajib diisi')
});