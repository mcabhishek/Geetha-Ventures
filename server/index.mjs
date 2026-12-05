import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import { db, seedDatabase } from './db.mjs';

seedDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'geetha-ventures-dev-secret-change-in-production';

const UPLOADS_DIR = path.resolve(process.cwd(), 'server', 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

app.use(cors());
app.use(express.json({ limit: '4mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

// Multer storage for admin project/testimonial uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
    cb(null, safeName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp', '.svg'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Allowed: jpg, jpeg, png, webp, svg'));
    }
  },
});

// Auth middleware
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
}

function parseProjectRow(row) {
  if (!row) return null;
  return {
    ...row,
    gallery_images: safeJsonParse(row.gallery_images, []),
    materials_used: safeJsonParse(row.materials_used, []),
    featured: Boolean(row.featured),
  };
}

function parseServiceRow(row) {
  if (!row) return null;
  return {
    ...row,
    highlights: safeJsonParse(row.highlights, []),
  };
}

function safeJsonParse(val, fallback) {
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'geetha-ventures-api' });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }
  const user = db.prepare('SELECT id, email, password_hash, name, role FROM users WHERE email = ?').get(String(email).trim().toLowerCase());
  if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '12h' }
  );
  res.json({
    token,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
});

app.get('/api/auth/me', requireAdmin, (req, res) => {
  res.json({ user: req.user });
});

// Public Projects
app.get('/api/projects', (req, res) => {
  const { category } = req.query;
  let rows;
  if (category && category !== 'All') {
    rows = db.prepare('SELECT * FROM projects WHERE category = ? ORDER BY id ASC').all(String(category));
  } else {
    rows = db.prepare('SELECT * FROM projects ORDER BY id ASC').all();
  }
  res.json(rows.map(parseProjectRow));
});

app.get('/api/projects/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug);
  if (!row) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(parseProjectRow(row));
});

// Public Services
app.get('/api/services', (_req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY display_order ASC, id ASC').all();
  res.json(rows.map(parseServiceRow));
});

// Public Testimonials (published only)
app.get('/api/testimonials', (_req, res) => {
  const rows = db.prepare('SELECT * FROM testimonials WHERE published = 1 ORDER BY id DESC').all();
  res.json(rows);
});

// Public Site Content
app.get('/api/content', (_req, res) => {
  const rows = db.prepare('SELECT key, value FROM site_content').all();
  const map = {};
  for (const r of rows) {
    map[r.key] = r.value;
  }
  res.json(map);
});

// Public Enquiry Submission (Configurator & Contact Form)
app.post('/api/enquiries', (req, res) => {
  const body = req.body || {};
  const fullName = String(body.full_name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const city = String(body.city || '').trim();
  const area = String(body.area || '').trim();

  if (fullName.length < 2) {
    return res.status(400).json({ error: 'Please provide your full name.' });
  }
  if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
    return res.status(400).json({ error: 'Please provide a valid phone number.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const propertyType = String(body.property_type || 'Apartment').trim();
  const propertySize = String(body.property_size || 'Custom').trim();
  const spaces = Array.isArray(body.spaces)
    ? body.spaces.join(', ')
    : String(body.spaces || 'Entire Home').trim();
  const style = String(body.style || 'Modern').trim();
  const budget = String(body.budget || 'Not decided').trim();
  const notes = String(body.notes || '').trim();
  const preferredContact = String(body.preferred_contact || 'Phone').trim();
  const source = String(body.source || 'configurator').trim();
  const refCode = `GV-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  const result = db.prepare(`
    INSERT INTO enquiries (
      reference_code, property_type, property_size, spaces, style, budget,
      city, area, full_name, phone, email, preferred_contact, notes, source, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')
  `).run(
    refCode, propertyType, propertySize, spaces, style, budget,
    city || 'Hassan, Karnataka', area || 'Not specified',
    fullName, phone, email, preferredContact, notes, source
  );

  const created = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({
    message: 'Your consultation request has been received. Our studio team will reach out shortly.',
    reference_code: refCode,
    enquiry: created,
  });
});

// ---------------- ADMIN ROUTES ----------------

app.get('/api/admin/enquiries', requireAdmin, (req, res) => {
  const { status, from, to, search } = req.query;
  const conditions = [];
  const params = [];

  if (status && status !== 'all') {
    conditions.push('status = ?');
    params.push(String(status));
  }
  if (from) {
    conditions.push("date(created_at) >= date(?)");
    params.push(String(from));
  }
  if (to) {
    conditions.push("date(created_at) <= date(?)");
    params.push(String(to));
  }
  if (search) {
    conditions.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR city LIKE ?)');
    const q = `%${String(search)}%`;
    params.push(q, q, q, q);
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM enquiries ${where} ORDER BY created_at DESC, id DESC`).all(...params);
  res.json(rows);
});

app.patch('/api/admin/enquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { status, notes } = req.body || {};
  const allowedStatuses = [
    'New',
    'Contacted',
    'Consultation Scheduled',
    'In Progress',
    'Completed',
    'Closed',
  ];
  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  const existing = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Enquiry not found' });
  }
  db.prepare(`
    UPDATE enquiries
    SET status = COALESCE(?, status),
        notes = COALESCE(?, notes),
        updated_at = datetime('now')
    WHERE id = ?
  `).run(status ?? null, notes ?? null, id);

  res.json(db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id));
});

app.get('/api/admin/enquiries/export', requireAdmin, (_req, res) => {
  const rows = db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
  const headers = [
    'ID', 'Full Name', 'Phone', 'Email', 'City', 'Area',
    'Property Type', 'Property Size', 'Spaces', 'Style', 'Budget',
    'Status', 'Source', 'Notes', 'Created At'
  ];
  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csvLines = [
    headers.join(','),
    ...rows.map((r) => [
      r.id, r.full_name, r.phone, r.email, r.city, r.area,
      r.property_type, r.property_size, r.spaces, r.style, r.budget,
      r.status, r.source, r.notes, r.created_at
    ].map(escapeCsv).join(','))
  ];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="geetha-ventures-enquiries.csv"');
  res.send(csvLines.join('\n'));
});

app.post('/api/admin/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided' });
  }
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});

app.post('/api/admin/projects', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.category || !b.location) {
    return res.status(400).json({ error: 'Title, category, and location are required' });
  }
  const slug = String(b.slug || b.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + '-' + Date.now().toString(36).slice(-4);

  const result = db.prepare(`
    INSERT INTO projects (slug, title, category, location, style, area_sqft, description, full_story, cover_image, before_image, after_image, gallery_images, materials_used, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    String(b.title),
    String(b.category),
    String(b.location),
    String(b.style || 'Contemporary'),
    Number(b.area_sqft) || 1500,
    String(b.description || ''),
    String(b.full_story || b.description || ''),
    String(b.cover_image || '/images/project-luxury-apt.svg'),
    String(b.before_image || '/images/before-room.svg'),
    String(b.after_image || '/images/after-room.svg'),
    JSON.stringify(Array.isArray(b.gallery_images) ? b.gallery_images : [b.cover_image || '/images/project-luxury-apt.svg']),
    JSON.stringify(Array.isArray(b.materials_used) ? b.materials_used : ['Natural Walnut', 'Travertine']),
    b.featured === false ? 0 : 1
  );

  res.status(201).json(parseProjectRow(db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid)));
});

app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
  const info = db.prepare('DELETE FROM projects WHERE id = ?').run(Number(req.params.id));
  if (info.changes === 0) return res.status(404).json({ error: 'Project not found' });
  res.json({ deleted: true });
});

app.get('/api/admin/testimonials', requireAdmin, (_req, res) => {
  res.json(db.prepare('SELECT * FROM testimonials ORDER BY id DESC').all());
});

app.post('/api/admin/testimonials', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.client_name || !b.location || !b.category || !b.quote) {
    return res.status(400).json({ error: 'Client name, location, category, and quote are required' });
  }
  const result = db.prepare(`
    INSERT INTO testimonials (client_name, location, category, quote, project_image, published)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    String(b.client_name).trim(),
    String(b.location).trim(),
    String(b.category).trim(),
    String(b.quote).trim(),
    String(b.project_image || '').trim(),
    b.published === false ? 0 : 1
  );
  res.status(201).json(db.prepare('SELECT * FROM testimonials WHERE id = ?').get(result.lastInsertRowid));
});

app.patch('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { published } = req.body || {};
  db.prepare('UPDATE testimonials SET published = ? WHERE id = ?').run(published ? 1 : 0, id);
  res.json(db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id));
});

app.delete('/api/admin/testimonials/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(Number(req.params.id));
  res.json({ deleted: true });
});

app.put('/api/admin/services/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { title, tagline, description } = req.body || {};
  db.prepare(`
    UPDATE services
    SET title = COALESCE(?, title),
        tagline = COALESCE(?, tagline),
        description = COALESCE(?, description)
    WHERE id = ?
  `).run(title ?? null, tagline ?? null, description ?? null, id);
  res.json(parseServiceRow(db.prepare('SELECT * FROM services WHERE id = ?').get(id)));
});

app.put('/api/admin/content', requireAdmin, (req, res) => {
  const updates = req.body || {};
  const upsert = db.prepare(`
    INSERT INTO site_content (key, value, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')
  `);
  for (const [k, v] of Object.entries(updates)) {
    upsert.run(String(k), String(v));
  }
  const rows = db.prepare('SELECT key, value FROM site_content').all();
  const map = {};
  for (const r of rows) map[r.key] = r.value;
  res.json(map);
});

// Serve built frontend in production if dist/ exists
const DIST_DIR = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Geetha Ventures API server listening on http://localhost:${PORT}`);
});
