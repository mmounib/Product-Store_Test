import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.SQLITE_PATH || path.join(__dirname, '../../data.sqlite');

export const db = new sqlite3.Database(dbPath);

export function run(query, params = []) {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

export function get(query, params = []) {
  return new Promise((resolve, reject) => {
    db.get(query, params, function (err, row) {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

export function all(query, params = []) {
  return new Promise((resolve, reject) => {
    db.all(query, params, function (err, rows) {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

export async function ensureDatabaseInitialized() {
  await run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    is_admin INTEGER NOT NULL DEFAULT 1
  )`);

  await run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);

  // Seed default admin if no users
  const existingUser = await get('SELECT id FROM users LIMIT 1');
  if (!existingUser) {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await run('INSERT INTO users (email, password_hash, name, is_admin) VALUES (?, ?, ?, 1)', [
      adminEmail,
      passwordHash,
      'Admin User',
    ]);
    // Seed a few products with Picsum images (stable seeds)
    const seedProducts = [
      {
        name: 'Minimalist Headphones',
        price: 79.99,
        description: 'Wireless over-ear headphones with clear sound and long battery life.',
        image_url: 'https://picsum.photos/seed/headphones/800/480'
      },
      {
        name: 'Classic Sunglasses',
        price: 49.00,
        description: 'Timeless design with UV protection lenses.',
        image_url: 'https://picsum.photos/seed/sunglasses/800/480'
      },
      {
        name: 'Leather Backpack',
        price: 129.99,
        description: 'Premium leather everyday backpack with padded laptop sleeve.',
        image_url: 'https://picsum.photos/seed/backpack/800/480'
      },
      {
        name: 'Smart Watch',
        price: 199.99,
        description: 'Track health stats and notifications on the go.',
        image_url: 'https://picsum.photos/seed/watch/800/480'
      },
      {
        name: 'Ceramic Mug',
        price: 14.50,
        description: 'Handmade ceramic mug for your daily coffee ritual.',
        image_url: 'https://picsum.photos/seed/mug/800/480'
      },
      {
        name: 'Running Sneakers',
        price: 89.95,
        description: 'Lightweight and breathable with great support.',
        image_url: 'https://picsum.photos/seed/sneakers/800/480'
      }
    ];
    for (const p of seedProducts) {
      await run('INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)', [
        p.name, p.price, p.description, p.image_url
      ]);
    }
  }

  // Backfill missing product images with stable Picsum URLs
  const productsMissingImages = await all("SELECT id FROM products WHERE image_url IS NULL OR TRIM(image_url) = ''");
  for (const row of productsMissingImages) {
    const url = `https://picsum.photos/seed/product-${row.id}/800/480`;
    await run('UPDATE products SET image_url = ? WHERE id = ?', [url, row.id]);
  }

  // Rewrite existing Unsplash URLs to Picsum for reliability
  const existingProducts = await all('SELECT id, image_url FROM products');
  for (const row of existingProducts) {
    if (row.image_url && row.image_url.includes('images.unsplash.com')) {
      const url = `https://picsum.photos/seed/product-${row.id}/800/480`;
      await run('UPDATE products SET image_url = ? WHERE id = ?', [url, row.id]);
    }
  }
}


