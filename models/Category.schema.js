import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  nombre: {type: String, required: true, unique: true},
  descripcion: {type: String, default: ''}
})

export const Category = mongoose.model('Category', categorySchema);

