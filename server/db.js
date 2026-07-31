const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

// Ensure data directory exists before opening SQLite database file
const dataDir = path.resolve(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Promisified helper methods for database operations
db.query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

db.getOne = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

db.runCmd = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
};

async function initDb() {
  db.serialize(async () => {
    // 1. Create Users Table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 2. Create Settings Table
    db.run(`CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      full_name TEXT NOT NULL,
      professional_title TEXT NOT NULL,
      hero_intro TEXT NOT NULL,
      about_bio TEXT NOT NULL,
      cv_url TEXT DEFAULT '',
      profile_image_url TEXT DEFAULT '',
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      location TEXT DEFAULT '',
      github_url TEXT DEFAULT '',
      linkedin_url TEXT DEFAULT '',
      twitter_url TEXT DEFAULT '',
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 3. Create Certificates Table
    db.run(`CREATE TABLE IF NOT EXISTS certificates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      issuer TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      credential_id TEXT DEFAULT '',
      credential_url TEXT DEFAULT '',
      image_url TEXT NOT NULL,
      description TEXT DEFAULT '',
      category TEXT DEFAULT 'General',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 4. Create Messages Table
    db.run(`CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 5. Create Skills Table
    db.run(`CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      proficiency INTEGER DEFAULT 90,
      display_order INTEGER DEFAULT 0
    )`);

    // 6. Create Experience Table
    db.run(`CREATE TABLE IF NOT EXISTS experience (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      company TEXT NOT NULL,
      period TEXT NOT NULL,
      description TEXT NOT NULL,
      display_order INTEGER DEFAULT 0
    )`);

    // 7. Create Education Table
    db.run(`CREATE TABLE IF NOT EXISTS education (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      degree TEXT NOT NULL,
      institution TEXT NOT NULL,
      period TEXT NOT NULL,
      description TEXT DEFAULT ''
    )`);

    // Seed Admin User
    const adminCount = await db.getOne('SELECT count(*) as count FROM users');
    if (!adminCount || adminCount.count === 0) {
      const defaultPasswordHash = await bcrypt.hash('admin123', 10);
      await db.runCmd(
        `INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)`,
        ['admin@portfolio.com', defaultPasswordHash, 'Alex Morgan', 'admin']
      );
      console.log('[DB] Seeded default admin user: admin@portfolio.com / admin123');
    }

    // Seed Settings
    const settingsExist = await db.getOne('SELECT count(*) as count FROM settings');
    if (!settingsExist || settingsExist.count === 0) {
      await db.runCmd(
        `INSERT INTO settings (
          id, full_name, professional_title, hero_intro, about_bio, cv_url, profile_image_url,
          email, phone, location, github_url, linkedin_url, twitter_url
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'Alex Morgan',
          'Senior Full Stack Engineer & Cloud Architect',
          'Building high-performance web applications, scalable cloud infrastructure, and modern digital experiences with passion & precision.',
          'With over 8 years of professional experience in software engineering, I specialize in React, Node.js, Cloud Architectures, and system scalability. I enjoy turning complex challenges into clean, elegant, and maintainable software solutions.',
          '/uploads/sample-cv.pdf',
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
          'alex.morgan@example.com',
          '+1 (555) 234-5678',
          'San Francisco, CA',
          'https://github.com',
          'https://linkedin.com',
          'https://twitter.com'
        ]
      );
      console.log('[DB] Seeded default portfolio settings.');
    }

    // Seed Certificates
    const certsCount = await db.getOne('SELECT count(*) as count FROM certificates');
    if (!certsCount || certsCount.count === 0) {
      await db.runCmd(
        `INSERT INTO certificates (title, issuer, issue_date, credential_id, credential_url, image_url, description, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'AWS Certified Solutions Architect – Associate',
          'Amazon Web Services',
          '2025-04-15',
          'AWS-ASA-948201',
          'https://aws.amazon.com/verification',
          'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80',
          'Validated expertise in designing distributed systems, cloud security, cost optimization, and resilient serverless architectures on AWS.',
          'Cloud & Infrastructure'
        ]
      );
      await db.runCmd(
        `INSERT INTO certificates (title, issuer, issue_date, credential_id, credential_url, image_url, description, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'Meta Senior Full Stack Developer Professional Certificate',
          'Meta',
          '2024-11-20',
          'META-FS-881290',
          'https://coursera.org/verify/meta',
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
          'Comprehensive certification covering React, Node.js, Django, Relational & NoSQL Databases, System Architecture, and CI/CD pipelines.',
          'Full Stack Engineering'
        ]
      );
      await db.runCmd(
        `INSERT INTO certificates (title, issuer, issue_date, credential_id, credential_url, image_url, description, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          'Certified Kubernetes Application Developer (CKAD)',
          'Linux Foundation',
          '2024-06-10',
          'LF-CKAD-55102',
          'https://cncf.io/certification/ckad',
          'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=80',
          'Demonstrated competence in designing, building, configuring, and deploying cloud-native applications for Kubernetes clusters.',
          'DevOps & Containers'
        ]
      );
      console.log('[DB] Seeded sample certificates.');
    }

    // Seed Skills
    const skillCount = await db.getOne('SELECT count(*) as count FROM skills');
    if (!skillCount || skillCount.count === 0) {
      const sampleSkills = [
        { name: 'React / Next.js', category: 'Frontend', proficiency: 95 },
        { name: 'TypeScript & JavaScript', category: 'Frontend', proficiency: 92 },
        { name: 'Tailwind CSS & Glassmorphism', category: 'Frontend', proficiency: 90 },
        { name: 'Node.js & Express API', category: 'Backend', proficiency: 94 },
        { name: 'PostgreSQL / SQLite / MongoDB', category: 'Backend', proficiency: 88 },
        { name: 'Docker & Kubernetes', category: 'DevOps', proficiency: 85 },
        { name: 'AWS Cloud Architecture', category: 'DevOps', proficiency: 87 },
        { name: 'REST & GraphQL APIs', category: 'Backend', proficiency: 90 }
      ];
      for (const sk of sampleSkills) {
        await db.runCmd(
          `INSERT INTO skills (name, category, proficiency) VALUES (?, ?, ?)`,
          [sk.name, sk.category, sk.proficiency]
        );
      }
      console.log('[DB] Seeded skills.');
    }

    // Seed Experience
    const expCount = await db.getOne('SELECT count(*) as count FROM experience');
    if (!expCount || expCount.count === 0) {
      await db.runCmd(
        `INSERT INTO experience (title, company, period, description) VALUES (?, ?, ?, ?)`,
        [
          'Lead Full Stack Engineer',
          'Apex Digital Systems',
          '2023 - Present',
          'Leading a team of 6 engineers building microservices and high-scale web platforms serving 1M+ active monthly users.'
        ]
      );
      await db.runCmd(
        `INSERT INTO experience (title, company, period, description) VALUES (?, ?, ?, ?)`,
        [
          'Senior Software Developer',
          'Vanguard Tech Labs',
          '2020 - 2023',
          'Architected cloud APIs, migrated legacy monoliths to containerized microservices, and reduced backend latency by 45%.'
        ]
      );
      console.log('[DB] Seeded experience.');
    }

    // Seed Education
    const eduCount = await db.getOne('SELECT count(*) as count FROM education');
    if (!eduCount || eduCount.count === 0) {
      await db.runCmd(
        `INSERT INTO education (degree, institution, period, description) VALUES (?, ?, ?, ?)`,
        [
          'B.S. in Computer Science',
          'University of California, Berkeley',
          '2016 - 2020',
          'Graduated with Honors. Specialized in Distributed Systems, Algorithms, and Software Engineering.'
        ]
      );
      console.log('[DB] Seeded education.');
    }

    // Seed Messages
    const msgCount = await db.getOne('SELECT count(*) as count FROM messages');
    if (!msgCount || msgCount.count === 0) {
      await db.runCmd(
        `INSERT INTO messages (name, email, subject, message, is_read) VALUES (?, ?, ?, ?, ?)`,
        [
          'Sarah Jenkins',
          'sarah.j@techrecruiter.com',
          'Inquiry about Senior Tech Lead Role',
          'Hi Alex! I reviewed your portfolio and credentials. We have an exciting lead architecture opportunity and would love to connect.',
          0
        ]
      );
      console.log('[DB] Seeded sample contact message.');
    }
  });
}

initDb();

module.exports = db;
