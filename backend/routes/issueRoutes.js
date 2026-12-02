import { Router } from 'express';
import Issue from '../models/Issue.js';
import auth from '../middleware/auth.js';
const router = Router();
router.patch('/:id', auth, async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id).populate('repository');
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    const allowed = issue.author.equals(req.user._id) || issue.repository.owner.equals(req.user._id);
    if (!allowed) return res.status(403).json({ message: 'Not allowed to update this issue' });
    if (['open', 'closed'].includes(req.body.status)) issue.status = req.body.status;
    if (typeof req.body.title === 'string') issue.title = req.body.title;
    if (typeof req.body.body === 'string') issue.body = req.body.body;
    await issue.save();
    await issue.populate('author', 'username name');
    res.json(issue);
  } catch (e) { next(e); }
});
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id).populate('repository');
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    if (!issue.author.equals(req.user._id) && !issue.repository.owner.equals(req.user._id)) return res.status(403).json({ message: 'Not allowed to delete this issue' });
    await issue.deleteOne();
    res.json({ message: 'Issue deleted' });
  } catch (e) { next(e); }
});
export default router;
