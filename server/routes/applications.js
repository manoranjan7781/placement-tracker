import { Router } from 'express';
import Application from '../models/Application.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'deadline', 'link', 'notes'];
// Accept only known fields from the client
const pick = (body) => {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    const error = new Error('Request body must be a JSON object');
    error.status = 400;
    throw error;
  }
  return Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));
};
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const notFound = (res) => res.status(404).json({ message: 'Application not found' });

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status) filter.status = String(status);
  if (search) filter.company = new RegExp(escapeRegex(String(search)), 'i');
  res.json(await Application.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.put('/:id', async (req, res) => {
  const doc = await Application.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true });
  return doc ? res.json(doc) : notFound(res);
});

router.delete('/:id', async (req, res) => {
  const doc = await Application.findByIdAndDelete(req.params.id);
  return doc ? res.status(204).end() : notFound(res);
});

export default router;
