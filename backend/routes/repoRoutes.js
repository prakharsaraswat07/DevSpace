import { Router } from 'express';
import Repository from '../models/Repository.js';
import Issue from '../models/Issue.js';
import auth from '../middleware/auth.js';
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const filter = { $or: [{ visibility: 'public' }, ...(req.user ? [{ owner: req.user._id }] : [])] };
    if (q) filter.$and = [{ $or: [{ name: { $regex: q, $options: 'i' } }, { description: { $regex: q, $options: 'i' } }] }];
    const repos = await Repository.find(filter).populate('owner', 'username name').sort({ updatedAt: -1 }).limit(50);
    res.json(repos.map(r => ({ ...r.toObject(), starCount: r.stars.length })));
  } catch (e) { next(e); }
});

router.post('/', auth, async (req, res, next) => {
  try {
    const { name, description, visibility, language, readme } = req.body;
    if (!name || !/^[a-zA-Z0-9._-]{1,80}$/.test(name)) return res.status(400).json({ message: 'Repository name is required and may contain letters, numbers, dots, underscores and hyphens' });
    const repo = await Repository.create({ name, description, visibility, language, readme, owner: req.user._id });
    await repo.populate('owner', 'username name');
    res.status(201).json(repo);
  } catch (e) { if (e.code === 11000) return res.status(409).json({ message: 'You already have a repository with that name' }); next(e); }
});

router.get('/:owner/:name', async (req, res, next) => {
  try {
    const owner = await (await import('../models/User.js')).default.findOne({ username: req.params.owner.toLowerCase() });
    if (!owner) return res.status(404).json({ message: 'Repository not found' });
    const repo = await Repository.findOne({ owner: owner._id, name: req.params.name }).populate('owner', 'username name');
    if (!repo || (repo.visibility === 'private' && !req.user?._id?.equals(owner._id))) return res.status(404).json({ message: 'Repository not found' });
    const issueCount = await Issue.countDocuments({ repository: repo._id, status: 'open' });
    res.json({ ...repo.toObject(), starCount: repo.stars.length, issueCount, isStarred: !!req.user && repo.stars.some(id => id.equals(req.user._id)) });
  } catch (e) { next(e); }
});

router.put('/:id', auth, async (req, res, next) => {
  try {
    const repo = await Repository.findById(req.params.id);
    if (!repo) return res.status(404).json({ message: 'Repository not found' });
    if (!repo.owner.equals(req.user._id)) return res.status(403).json({ message: 'Only the owner can edit this repository' });
    ['name', 'description', 'visibility', 'language', 'readme'].forEach(k => { if (req.body[k] !== undefined) repo[k] = req.body[k]; });
    await repo.save();
    await repo.populate('owner', 'username name');
    res.json(repo);
  } catch (e) { next(e); }
});

router.delete('/:id', auth, async (req, res, next) => {
  try {
    const repo = await Repository.findById(req.params.id);
    if (!repo) return res.status(404).json({ message: 'Repository not found' });
    if (!repo.owner.equals(req.user._id)) return res.status(403).json({ message: 'Only the owner can delete this repository' });
    await Issue.deleteMany({ repository: repo._id });
    await repo.deleteOne();
    res.json({ message: 'Repository deleted' });
  } catch (e) { next(e); }
});

router.post('/:id/star', auth, async (req, res, next) => {
  try {
    const repo = await Repository.findById(req.params.id);
    if (!repo || (repo.visibility === 'private' && !repo.owner.equals(req.user._id))) return res.status(404).json({ message: 'Repository not found' });
    const already = repo.stars.some(id => id.equals(req.user._id));
    repo.stars = already ? repo.stars.filter(id => !id.equals(req.user._id)) : [...repo.stars, req.user._id];
    await repo.save();
    res.json({ starred: !already, starCount: repo.stars.length });
  } catch (e) { next(e); }
});

router.get('/:id/issues', async (req, res, next) => {
  try {
    const repo = await Repository.findById(req.params.id).populate('owner', 'username');
    if (!repo || (repo.visibility === 'private' && !req.user?._id?.equals(repo.owner._id))) return res.status(404).json({ message: 'Repository not found' });
    const issues = await Issue.find({ repository: repo._id }).populate('author', 'username name').sort({ createdAt: -1 });
    res.json(issues);
  } catch (e) { next(e); }
});

router.post('/:id/issues', auth, async (req, res, next) => {
  try {
    const repo = await Repository.findById(req.params.id);
    if (!repo || (repo.visibility === 'private' && !repo.owner.equals(req.user._id))) return res.status(404).json({ message: 'Repository not found' });
    if (!req.body.title?.trim()) return res.status(400).json({ message: 'Issue title is required' });
    const issue = await Issue.create({ title: req.body.title, body: req.body.body, repository: repo._id, author: req.user._id });
    await issue.populate('author', 'username name');
    res.status(201).json(issue);
  } catch (e) { next(e); }
});
export default router;
