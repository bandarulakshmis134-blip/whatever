import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { createSubscription, getSubscriptionsByUser, findCreatorById } from '../data/store.js';

const router = express.Router();

router.get('/', requireAuth, (req, res) => {
  const subscriptions = getSubscriptionsByUser(req.user.id);
  res.json(subscriptions);
});

router.post('/', requireAuth, (req, res) => {
  const { creatorId, plan } = req.body || {};
  if (!creatorId || !plan) {
    return res.status(400).json({ error: 'creatorId and plan are required' });
  }

  const creator = findCreatorById(creatorId);
  if (!creator) {
    return res.status(404).json({ error: 'Creator not found' });
  }

  const subscription = createSubscription({ creatorId, plan, userId: req.user.id });
  res.status(201).json(subscription);
});

export default router;
