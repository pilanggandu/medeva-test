import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    id_klinik: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Klinik',
        required: true,
    },
    nama_lengkap: {
        type: String,
        required: true,
        maxLength: 40
    },
    email: {
        type: String,
        required: true,
        unique: true,
        maxLength: 30
    },
    username: {
        type: String,
        required: true,
        unique: true,
        maxLength: 20
    },
    password_hash: {
        type: String,
        required: true
    },
    is_admin: {
        type: Boolean,
        required: true,
        default: false
    },
}, { timestamps: true });

export default mongoose.model('User', userSchema);