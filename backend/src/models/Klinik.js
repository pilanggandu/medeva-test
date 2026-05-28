import mongoose from 'mongoose';

const klinikSchema = new mongoose.Schema({
    nama: {
        type: String,
        required: true,
        maxLength: 50
    },
    alamat: {
        type: String,
        default: null
    },
    kode_auth: {
        type: String,
        required: true,
        unique: true,
        maxLength: 20
    },
}, { timestamps: true });

export default mongoose.model('Klinik', klinikSchema);
