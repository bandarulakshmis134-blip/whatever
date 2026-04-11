import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createCreator, getCreators, findCreatorById } from '../data/store.js';

const router = express.Router();

router.get('/', (req, res) => {
  const creators = getCreators();
  res.json(creators);
});

router.post('/', requireAuth, (req, res) => {
  const { displayName, bio, category } = req.body || {};
  if (!displayName || !bio || !category) {
    return res.status(400).json({ error: 'displayName, bio, and category are required' });
  }

  const creator = createCreator({ displayName, bio, category, userId: req.user.id });
  res.status(201).json(creator);
});

router.get('/:creatorId', (req, res) => {
  const { creatorId } = req.params;
  const creator = findCreatorById(creatorId);
  if (!creator) {
    return res.status(404).json({ error: 'Creator not found' });
  }
  res.json(creator);
});

export default router;
