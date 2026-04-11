import User from '../models/User.js';

export async function createUser({ name, email, passwordHash }) {
  const user = new User({ name, email, passwordHash });
  await user.save();
  return user;
}

export async function findUserByEmail(email) {
  return await User.findOne({ email: email.toLowerCase() });
}

export async function findUserById(id) {
  return await User.findById(id);
}

// For simplicity, keeping refresh tokens in memory for now
const refreshTokens = [];

export function saveRefreshToken(token, userId) {
  refreshTokens.push({ token, userId, createdAt: new Date().toISOString() });
}

export function findRefreshToken(token) {
  return refreshTokens.find((item) => item.token === token);
}

export function revokeRefreshToken(token) {
  const index = refreshTokens.findIndex((item) => item.token === token);
  if (index > -1) {
    refreshTokens.splice(index, 1);
  }
}

// Placeholder for other entities
export function createCreator(profile) {
  // TODO: implement
  return { id: 'placeholder', ...profile };
}

export function getCreators() {
  // TODO: implement
  return [];
}

export function findCreatorById(id) {
  // TODO: implement
  return null;
}

export function createContent(item) {
  const content = { id: randomUUID(), ...item, createdAt: new Date().toISOString() };
  db.content.push(content);
  return content;
}

export function getContent() {
  return db.content;
}

export function findContentById(id) {
  return db.content.find((item) => item.id === id);
}

export function updateContentById(id, updates) {
  const content = findContentById(id);
  if (!content) return null;
  Object.assign(content, updates, { updatedAt: new Date().toISOString() });
  return content;
}

export function deleteContentById(id) {
  const originalLength = db.content.length;
  db.content = db.content.filter((item) => item.id !== id);
  return db.content.length < originalLength;
}

export function createSubscription(subscription) {
  const item = { id: randomUUID(), ...subscription, createdAt: new Date().toISOString() };
  db.subscriptions.push(item);
  return item;
}

export function getSubscriptionsByUser(userId) {
  return db.subscriptions.filter((item) => item.userId === userId);
}

export function getSubscriptionsByCreator(creatorId) {
  return db.subscriptions.filter((item) => item.creatorId === creatorId);
}
