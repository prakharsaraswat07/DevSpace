import mongoose from 'mongoose';
const repositorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, default: '', maxlength: 300 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  language: { type: String, default: 'JavaScript' },
  readme: { type: String, default: '# Welcome\n\nAdd a README to describe your project.' },
  stars: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });
repositorySchema.index({ name: 'text', description: 'text' });
repositorySchema.index({ owner: 1, name: 1 }, { unique: true });
export default mongoose.model('Repository', repositorySchema);
