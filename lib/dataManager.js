import fs from 'fs';
import path from 'path';
import os from 'os';

const DATA_DIR = path.join(os.homedir(), '.zeno');
const DATA_FILE = path.join(DATA_DIR, 'websites.json');

export function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

export function readWebsites() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu không đúng định dạng mảng');
    }
    return data;
  } catch {
    return [];
  }
}

export function writeWebsites(websites) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(websites, null, 2), 'utf-8');
}

export function getNextId(websites) {
  if (websites.length === 0) return 1;
  return Math.max(...websites.map((w) => w.id)) + 1;
}

export { DATA_FILE };
