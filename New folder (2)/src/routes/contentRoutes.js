import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createContent, getContent, findContentById, updateContentById, deleteContentById, findCreatorById } from '../data/store.js';

const router = express.Router();

router.get('/', (req, res) => {
  const items = getContent();
  res.json(items);
});

router.post('/', requireAuth, (req, res) => {
  const { title, description, creatorId, visibility } = req.body || {};
  if (!title || !description || !creatorId || !visibility) {
    return res.status(400).json({ error: 'title, description, creatorId, and visibility are required' });
  }

  const creator = findCreatorById(creatorId);
  if (!creator) {
    return res.status(404).json({ error: 'Creator not found' });
  }

  const content = createContent({ title, description, creatorId, visibility, ownerId: req.user.id });
  res.status(201).json(content);
});

router.get('/:contentId', (req, res) => {
  const content = findContentById(req.params.contentId);
  if (!content) {
    return res.status(404).json({ error: 'Content not found' });
  }
  res.json(content);
});

router.patch('/:contentId', requireAuth, (req, res) => {
  const content = findContentById(req.params.contentId);
  if (!content) {
    return res.status(404).json({ error: 'Content not found' });
  }
  if (content.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'You are not allowed to update this content' });
  }

  const updates = {};
  const { title, description, visibility } = req.body || {};
  if (title) updates.title = title;
  if (description) updates.description = description;
  if (visibility) updates.visibility = visibility;

  const updated = updateContentById(content.id, updates);
  res.json(updated);
});

router.delete('/:contentId', requireAuth, (req, res) => {
  const content = findContentById(req.params.contentId);
  if (!content) {
    return res.status(404).json({ error: 'Content not found' });
  }
  if (content.ownerId !== req.user.id) {
    return res.status(403).json({ error: 'You are not allowed to delete this content' });
  }

  const deleted = deleteContentById(content.id);
  if (!deleted) {
    return res.status(500).json({ error: 'Failed to delete content' });
  }
  res.status(204).send();
});

export default router;
