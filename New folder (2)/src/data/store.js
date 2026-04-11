import { randomUUID } from 'crypto';

const db = {
  users: [],
  refreshTokens: [],
  creators: [],
  content: [],
  subscriptions: []
};

export function createUser({ name, email, passwordHash }) {
  const user = { id: randomUUID(), name, email, passwordHash };
  db.users.push(user);
  return user;
}

export function findUserByEmail(email) {
  return db.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id) {
  return db.users.find((user) => user.id === id);
}

export function saveRefreshToken(token, userId) {
  db.refreshTokens.push({ token, userId, createdAt: new Date().toISOString() });
}

export function findRefreshToken(token) {
  return db.refreshTokens.find((item) => item.token === token);
}

export function revokeRefreshToken(token) {
  db.refreshTokens = db.refreshTokens.filter((item) => item.token !== token);
}

export function createCreator(profile) {
  const creator = { id: randomUUID(), ...profile, createdAt: new Date().toISOString() };
  db.creators.push(creator);
  return creator;
}

export function getCreators() {
  return db.creators;
}

export function findCreatorById(id) {
  return db.creators.find((creator) => creator.id === id);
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
