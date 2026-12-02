import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9-]{3,24}$/ },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  bio: { type: String, default: '', maxlength: 240 },
  location: { type: String, default: '' },
  website: { type: String, default: '' },
  starredRepos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Repository' }]
}, { timestamps: true });
export default mongoose.model('User', userSchema);
