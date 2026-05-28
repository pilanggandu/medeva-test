import * as yup from 'yup';

export const categorySchema = yup.object({
  nama_ruangan: yup.string().required('Nama ruangan wajib diisi').max(100),
  id_kelas_ruangan: yup.string().required('Kelas wajib dipilih'),
  harga_ruangan: yup.string().required('Harga wajib diisi').max(100),
  jenis_kelamin: yup.string().nullable().oneOf(['Semua', 'Laki-laki', 'Perempuan', null]),
  usia: yup.string().nullable().oneOf(['Semua', 'Anak', 'Dewasa', null]),
  penyakit: yup.string().nullable().max(100),
  fasilitas_ruangan: yup.array().nullable(),
});