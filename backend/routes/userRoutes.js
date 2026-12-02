import { Router } from 'express';
import User from '../models/User.js';
import Repository from '../models/Repository.js';
import auth from '../middleware/auth.js';
const router = Router();

router.get('/:username', async (req, res, next) => {
  try {
    const user = await User.findOne({ username: req.params.username.toLowerCase() });
    if (!user) return res.status(404).json({ message: 'User not found' });
    const repos = await Repository.find({ owner: user._id, $or: [{ visibility: 'public' }, ...(req.user?._id?.equals(user._id) ? [{}] : [])] }).sort({ updatedAt: -1 });
    res.json({ user: { name: user.name, username: user.username, bio: user.bio, location: user.location, website: user.website, joined: user.createdAt }, repositories: repos.map(r => ({ ...r.toObject(), starCount: r.stars.length })) });
  } catch (e) { next(e); }
});

router.put('/me/profile', auth, async (req, res, next) => {
  try {
    const { name, bio, location, website } = req.body;
    req.user.name = name ?? req.user.name;
    req.user.bio = bio ?? req.user.bio;
    req.user.location = location ?? req.user.location;
    req.user.website = website ?? req.user.website;
    await req.user.save();
    res.json({ user: { name: req.user.name, username: req.user.username, email: req.user.email, bio: req.user.bio, location: req.user.location, website: req.user.website } });
  } catch (e) { next(e); }
});
export default router;
