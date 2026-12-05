import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'geetha-ventures.db');
export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT DEFAULT '',
    property_type TEXT NOT NULL,
    property_size TEXT NOT NULL,
    spaces TEXT NOT NULL,
    style TEXT NOT NULL,
    budget TEXT NOT NULL,
    city TEXT NOT NULL,
    area TEXT NOT NULL,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    preferred_contact TEXT DEFAULT 'Phone',
    notes TEXT DEFAULT '',
    source TEXT DEFAULT 'configurator',
    status TEXT NOT NULL DEFAULT 'New',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT NOT NULL,
    style TEXT NOT NULL,
    area_sqft INTEGER NOT NULL,
    description TEXT NOT NULL,
    full_story TEXT NOT NULL,
    cover_image TEXT NOT NULL,
    before_image TEXT DEFAULT '',
    after_image TEXT DEFAULT '',
    gallery_images TEXT NOT NULL DEFAULT '[]',
    materials_used TEXT NOT NULL DEFAULT '[]',
    featured INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL,
    highlights TEXT NOT NULL DEFAULT '[]',
    display_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    location TEXT NOT NULL,
    category TEXT NOT NULL,
    quote TEXT NOT NULL,
    project_image TEXT DEFAULT '',
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS site_content (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export function seedDatabase() {
  const adminEmail = process.env.ADMIN_EMAIL || 'geethaventures11@gmail.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'StudioAdmin2026!';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
  if (!existingAdmin) {
    const hash = bcrypt.hashSync(adminPassword, 10);
    db.prepare('INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)')
      .run(adminEmail, hash, 'Er. Harshith Kumar', 'admin');
  }

  // Seed Concept Visualizations if empty
  const projectCount = db.prepare('SELECT COUNT(*) as cnt FROM projects').get();
  if (projectCount.cnt === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (slug, title, category, location, style, area_sqft, description, full_story, cover_image, before_image, after_image, gallery_images, materials_used, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const seedProjects = [
      {
        slug: 'concept-luxury-villa-living',
        title: 'Double-Height Villa Pavilion (Concept Visualization)',
        category: 'Luxury Villas',
        location: 'Hassan & Karnataka Concept',
        style: 'Contemporary Architectural',
        area_sqft: 3800,
        description: 'Sample concept visualization featuring vertical oak paneling, limestone hearth, and warm bronze pendant lighting.',
        full_story: 'Concept visualization demonstrating how Geetha Ventures approaches double-height villa living spaces—combining natural daylight, vertical timber millwork, and honed stone plinths for timeless spatial calm.',
        cover_image: '/images/project-modern-villa.jpg',
        before_image: '/images/before-room.svg',
        after_image: '/images/after-room.svg',
        gallery_images: JSON.stringify(['/images/project-modern-villa.jpg', '/images/after-room.svg', '/images/project-bedroom.jpg']),
        materials_used: JSON.stringify(['European Oak Paneling', 'Honed Limestone', 'Brushed Bronze', 'Linen Boucle']),
        featured: 1,
      },
      {
        slug: 'concept-european-island-kitchen',
        title: 'Monolith Island Kitchen (Concept Visualization)',
        category: 'Modular Kitchens',
        location: 'Hassan & Karnataka Concept',
        style: 'European Modular',
        area_sqft: 320,
        description: 'Sample concept visualization pairing American walnut tall towers, matte graphite drawers, and vein-cut travertine.',
        full_story: 'Concept visualization illustrating ergonomic kitchen zoning with built-in appliance towers, soft-close drawers, and under-cabinet 3000K task lighting.',
        cover_image: '/images/project-kitchen.jpg',
        before_image: '/images/before-room.svg',
        after_image: '/images/project-kitchen.jpg',
        gallery_images: JSON.stringify(['/images/project-kitchen.jpg', '/images/project-luxury-apt.svg']),
        materials_used: JSON.stringify(['American Walnut', 'Anti-Fingerprint Graphite PU', 'Vein-Cut Travertine', 'Brushed Bronze']),
        featured: 1,
      },
      {
        slug: 'concept-master-suite-sanctuary',
        title: 'Fluted Walnut Master Suite (Concept Visualization)',
        category: 'Bedrooms',
        location: 'Hassan & Karnataka Concept',
        style: 'Soft Minimalist',
        area_sqft: 460,
        description: 'Sample concept visualization with upholstered sand linen headboard, fluted walnut wall, and bronze pendants.',
        full_story: 'Concept visualization showing calm bedroom proportions with integrated bedside lighting, concealed wiring, and floor-to-ceiling wardrobe storage.',
        cover_image: '/images/project-bedroom.jpg',
        before_image: '/images/before-room.svg',
        after_image: '/images/project-bedroom.jpg',
        gallery_images: JSON.stringify(['/images/project-bedroom.jpg', '/images/project-compact-apt.svg']),
        materials_used: JSON.stringify(['Fluted Walnut Veneer', 'Sand Linen', 'Ivory Limewash', 'Satin Bronze']),
        featured: 1,
      },
      {
        slug: 'concept-3bhk-living-residence',
        title: '3BHK Residence Living Room (Concept Visualization)',
        category: 'Living Rooms',
        location: 'Hassan & Karnataka Concept',
        style: 'Warm Modern',
        area_sqft: 1850,
        description: 'Sample concept visualization with fluted media unit, travertine coffee table, and modular seating.',
        full_story: 'Concept visualization for modern apartment living rooms—balancing natural light, concealed media cabling, and durable everyday upholstery.',
        cover_image: '/images/project-luxury-apt.svg',
        before_image: '/images/before-room.svg',
        after_image: '/images/after-room.svg',
        gallery_images: JSON.stringify(['/images/project-luxury-apt.svg', '/images/after-room.svg']),
        materials_used: JSON.stringify(['Smoked Walnut', 'Roman Travertine', 'Belgian Boucle', 'Warm Ivory Paint']),
        featured: 1,
      },
      {
        slug: 'concept-compact-wardrobe-system',
        title: 'Seamless Modular Storage & Wardrobe (Concept Visualization)',
        category: 'Wardrobes',
        location: 'Hassan & Karnataka Concept',
        style: 'Japandi Modular',
        area_sqft: 1200,
        description: 'Sample concept visualization showcasing floor-to-ceiling matte sand wardrobes and integrated study niche.',
        full_story: 'Concept visualization demonstrating space-saving residential interiors with flush cabinetry, champagne hardware, and warm oak study accents.',
        cover_image: '/images/project-compact-apt.svg',
        before_image: '/images/before-room.svg',
        after_image: '/images/project-compact-apt.svg',
        gallery_images: JSON.stringify(['/images/project-compact-apt.svg', '/images/project-bedroom.jpg']),
        materials_used: JSON.stringify(['Matte Sand Laminate', 'Natural Ash Veneer', 'Fluted Glass', 'Champagne Aluminum']),
        featured: 1,
      },
      {
        slug: 'concept-commercial-atelier',
        title: 'Executive Studio & Commercial Lounge (Concept Visualization)',
        category: 'Commercial Interiors',
        location: 'Hassan & Karnataka Concept',
        style: 'Architectural Bespoke',
        area_sqft: 2400,
        description: 'Sample concept visualization featuring sculpted travertine reception desk and vertical walnut acoustic slats.',
        full_story: 'Concept visualization for commercial offices and client lounges, pairing acoustic timber baffles with monolithic stone surfaces.',
        cover_image: '/images/project-commercial.svg',
        before_image: '/images/before-room.svg',
        after_image: '/images/project-commercial.svg',
        gallery_images: JSON.stringify(['/images/project-commercial.svg', '/images/studio-about.svg']),
        materials_used: JSON.stringify(['Roman Travertine', 'Acoustic Walnut Slats', 'Satin Bronze', 'Micro-Cement']),
        featured: 1,
      },
    ];

    for (const p of seedProjects) {
      insertProject.run(
        p.slug, p.title, p.category, p.location, p.style, p.area_sqft,
        p.description, p.full_story, p.cover_image, p.before_image, p.after_image,
        p.gallery_images, p.materials_used, p.featured
      );
    }
  }

  // Seed exact 5 official services from Geetha Ventures business card
  const serviceCount = db.prepare('SELECT COUNT(*) as cnt FROM services').get();
  if (serviceCount.cnt === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (slug, title, tagline, description, image, highlights, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const officialServices = [
      {
        slug: 'turnkey-projects',
        title: 'Turnkey Projects',
        tagline: '01 · Complete End-to-End Execution',
        description: 'Complete project execution from architectural planning and material selection to site execution, installation, and final handover.',
        image: '/images/project-modern-villa.jpg',
        highlights: JSON.stringify(['Planning & Design', 'Material Selection', 'Execution & Installation', 'Project Handover']),
      },
      {
        slug: 'luxury-interior',
        title: 'Luxury Interior',
        tagline: '02 · Bespoke Residential & Commercial',
        description: 'Premium interior design and execution for modern homes—luxury living rooms, modular kitchens, bedrooms, wardrobes, false ceilings, and wall treatments.',
        image: '/images/project-kitchen.jpg',
        highlights: JSON.stringify(['Luxury Living Rooms', 'Modular Kitchens', 'Bedrooms & Wardrobes', 'False Ceilings & Wall Treatments']),
      },
      {
        slug: 'architectural-planning',
        title: 'Architectural Planning',
        tagline: '03 · Spatial & Structural Precision',
        description: 'Professional architectural planning and space utilization including floor plans, building layouts, elevations, and 3D visualization.',
        image: '/images/project-luxury-apt.svg',
        highlights: JSON.stringify(['Floor Plans', 'Building Layouts', 'Elevations', 'Space Planning & Visualization']),
      },
      {
        slug: 'design-consultation',
        title: 'Design & Consultation',
        tagline: '04 · Personalized Architectural Guidance',
        description: 'Personalized interior consultation guiding concept development, design selection, material curation, and 3D visualization.',
        image: '/images/project-bedroom.jpg',
        highlights: JSON.stringify(['Concept Development', 'Design Selection', 'Material Guidance', '3D Visualization']),
      },
      {
        slug: 'estimation-costing',
        title: 'Estimation & Costing',
        tagline: '05 · Transparent Engineering Budgets',
        description: 'Civil-engineering-backed project estimation, material quantity calculations, itemized cost breakdowns, and budget planning.',
        image: '/images/studio-about.svg',
        highlights: JSON.stringify(['Material Estimation', 'Quantity Calculations', 'Cost Breakdowns', 'Budget Planning']),
      },
    ];

    officialServices.forEach((s, idx) => {
      insertService.run(s.slug, s.title, s.tagline, s.description, s.image, s.highlights, idx + 1);
    });
  }

  // Seed official Geetha Ventures site content
  const contentCount = db.prepare('SELECT COUNT(*) as cnt FROM site_content').get();
  if (contentCount.cnt === 0) {
    const insertContent = db.prepare('INSERT INTO site_content (key, value) VALUES (?, ?)');
    insertContent.run('company_name', 'GEETHA VENTURES');
    insertContent.run('representative', 'Er. Harshith Kumar');
    insertContent.run('qualification', 'B.Tech in Civil Engineering');
    insertContent.run('studio_phone', '82175 84642');
    insertContent.run('studio_whatsapp', '918217584642');
    insertContent.run('studio_email', 'geethaventures11@gmail.com');
    insertContent.run('studio_instagram', '@geetha_ventures');
    insertContent.run('studio_address', 'Hassan, Karnataka, India');
  }
}
