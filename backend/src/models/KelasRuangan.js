import mongoose from 'mongoose';

const kelasSchema = new mongoose.Schema({
    id_klinik: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Klinik',
        required: true
    },
    nama_kelas: {
        type: String,
        required: true,
        maxLength: 40
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

export default mongoose.model('KelasRuangan', kelasSchema);