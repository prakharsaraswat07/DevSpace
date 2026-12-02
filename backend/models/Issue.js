import mongoose from 'mongoose';
const issueSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  body: { type: String, default: '', maxlength: 3000 },
  repository: { type: mongoose.Schema.Types.ObjectId, ref: 'Repository', required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['open', 'closed'], default: 'open' }
}, { timestamps: true });
export default mongoose.model('Issue', issueSchema);
