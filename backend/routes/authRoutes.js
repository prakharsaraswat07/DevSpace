import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import { makeToken } from '../utils/token.js';
const router = Router();

router.post('/register', async (req, res, next) => {
  try {
    const { name, username, email, password } = req.body;
    if (!name || !username || !email || !password) return res.status(400).json({ message: 'All fields are required' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters' });
    const cleanUsername = username.toLowerCase().trim();
    if (!/^[a-z0-9-]{3,24}$/.test(cleanUsername)) return res.status(400).json({ message: 'Username must be 3–24 characters (letters, numbers, hyphens)' });
    const exists = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username: cleanUsername }] });
    if (exists) return res.status(409).json({ message: 'Email or username is already registered' });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, username: cleanUsername, email, password: passwordHash });
    res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (e) { next(e); }
});

router.get('/me', auth, async (req, res) => res.json({ user: publicUser(req.user) }));
function publicUser(u) {
  return { id: u._id, name: u.name, username: u.username, email: u.email, bio: u.bio, location: u.location, website: u.website };
}
export default router;
