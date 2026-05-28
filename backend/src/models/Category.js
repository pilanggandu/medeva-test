import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    id_klinik: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Klinik',
        required: true
    },
    id_kelas_ruangan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'KelasRuangan',
        required: true
    },
    jenis_kelamin: {
        type: String,
        maxLength: 20,
        default: null
    },
    usia: {
        type: String,
        maxLength: 20,
        default: null
    },
    penyakit: {
        type: String,
        maxLength: 100,
        default: null
    },
    nama_ruangan: {
        type: String,
        required: true,
        maxLength: 100
    },
    harga_ruangan: {
        type: String,
        required: true,
        maxLength: 50
    },
    fasilitas_ruangan: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('Category', categorySchema);