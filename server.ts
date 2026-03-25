import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("cybersafe.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    name TEXT DEFAULT '',
    password TEXT DEFAULT '',
    xp INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    badges TEXT DEFAULT '[]'
  );
  
  CREATE TABLE IF NOT EXISTS simulation_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    scenario TEXT,
    stolen_data TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS scenario_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    scenario TEXT NOT NULL,
    xp_gain INTEGER DEFAULT 0,
    outcome TEXT DEFAULT 'completed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Lightweight schema migration for existing local databases.
try {
  db.exec("ALTER TABLE users ADD COLUMN name TEXT DEFAULT '';");
} catch {}

try {
  db.exec("ALTER TABLE users ADD COLUMN password TEXT DEFAULT '';");
} catch {}

const normalizeEmail = (email: string | undefined | null) => (email || "").trim().toLowerCase();

type ScoreCategoryKey =
  | "phishing-awareness"
  | "web-safety"
  | "password-hygiene"
  | "network-security"
  | "device-security"
  | "privacy-practices";

type ScoreCategoryConfig = {
  key: ScoreCategoryKey;
  name: string;
  color: string;
  tips: string[];
};

const CATEGORY_CONFIG: Record<ScoreCategoryKey, ScoreCategoryConfig> = {
  "phishing-awareness": {
    key: "phishing-awareness",
    name: "Phishing Awareness",
    color: "#4F8EF7",
    tips: ["Watch for urgency in email subject lines", "Always verify sender addresses"],
  },
  "web-safety": {
    key: "web-safety",
    name: "Web Safety",
    color: "#00D4FF",
    tips: ["Check URL spelling before entering credentials", "Use only official app or bookmarked domains"],
  },
  "password-hygiene": {
    key: "password-hygiene",
    name: "Password Hygiene",
    color: "#a855f7",
    tips: ["Use a password manager", "Enable 2FA on all important accounts"],
  },
  "network-security": {
    key: "network-security",
    name: "Network Security",
    color: "#f97316",
    tips: ["Avoid public WiFi for sensitive logins", "Confirm links before opening payment pages"],
  },
  "device-security": {
    key: "device-security",
    name: "Device Security",
    color: "#22c55e",
    tips: ["Keep OS and apps updated", "Review app permissions regularly"],
  },
  "privacy-practices": {
    key: "privacy-practices",
    name: "Privacy Practices",
    color: "#ec4899",
    tips: ["Limit personal info on social media", "Review privacy settings quarterly"],
  },
};

function mapScenarioToCategory(scenario: string): ScoreCategoryKey {
  if (scenario.startsWith("phishing-email")) return "phishing-awareness";
  if (scenario.includes("fake-website") || scenario.includes("instagram-login")) return "web-safety";
  if (scenario.includes("otp")) return "password-hygiene";
  if (scenario.includes("upi") || scenario.includes("qr-code")) return "network-security";
  if (scenario.includes("fake-job")) return "privacy-practices";
  return "device-security";
}

function buildCyberScoreCategories(userId: number) {
  const rows = db.prepare(
    `SELECT
      scenario,
      COUNT(*) AS attempts,
      SUM(CASE WHEN outcome LIKE '%safe%' THEN 1 ELSE 0 END) AS safe_count,
      SUM(CASE WHEN outcome LIKE '%compromised%' OR outcome LIKE '%risky%' THEN 1 ELSE 0 END) AS risky_count
    FROM scenario_results
    WHERE user_id = ?
    GROUP BY scenario`
  ).all(userId) as Array<{ scenario: string; attempts: number; safe_count: number | null; risky_count: number | null }>;

  const aggregate: Record<ScoreCategoryKey, { attempts: number; safe: number; risky: number }> = {
    "phishing-awareness": { attempts: 0, safe: 0, risky: 0 },
    "web-safety": { attempts: 0, safe: 0, risky: 0 },
    "password-hygiene": { attempts: 0, safe: 0, risky: 0 },
    "network-security": { attempts: 0, safe: 0, risky: 0 },
    "device-security": { attempts: 0, safe: 0, risky: 0 },
    "privacy-practices": { attempts: 0, safe: 0, risky: 0 },
  };

  for (const row of rows) {
    const key = mapScenarioToCategory(row.scenario || "");
    aggregate[key].attempts += Number(row.attempts || 0);
    aggregate[key].safe += Number(row.safe_count || 0);
    aggregate[key].risky += Number(row.risky_count || 0);
  }

  return (Object.keys(aggregate) as ScoreCategoryKey[])
    .filter((key) => aggregate[key].attempts > 0)
    .map((key) => {
      const item = aggregate[key];
      const safeRate = item.safe / item.attempts;
      const score = Math.max(0, Math.min(100, Math.round(safeRate * 100)));
      return {
        key,
        name: CATEGORY_CONFIG[key].name,
        score,
        maxScore: 100,
        color: CATEGORY_CONFIG[key].color,
        tips: CATEGORY_CONFIG[key].tips,
      };
    });
}

async function startServer() {
  const app = express();
  const PORT = 4000;

  app.use(express.json());

  // API Routes
  app.post("/api/signup", (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const name = String(req.body?.name || "").trim();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const existing = db.prepare("SELECT id, password FROM users WHERE email = ?").get(email) as any;
    if (existing) {
      const existingPassword = String(existing.password || "");
      if (!existingPassword) {
        db.prepare("UPDATE users SET name = ?, password = ? WHERE id = ?").run(name, password, existing.id);
        const upgraded = db.prepare("SELECT * FROM users WHERE id = ?").get(existing.id) as any;
        return res.status(200).json({
          email: upgraded.email,
          xp: upgraded.xp ?? 0,
          level: upgraded.level ?? 1,
          badges: JSON.parse(upgraded.badges || "[]"),
          stats: {
            scenariosPlayed: 0,
            totalScenarioXp: 0,
            safeOutcomes: 0,
            riskyOutcomes: 0,
            cyberScoreCategories: [],
          },
        });
      }

      return res.status(409).json({ error: "Account already exists. Please login." });
    }

    const info = db.prepare("INSERT INTO users (email, name, password) VALUES (?, ?, ?)").run(email, name, password);
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid) as any;

    return res.status(201).json({
      email: user.email,
      xp: user.xp ?? 0,
      level: user.level ?? 1,
      badges: JSON.parse(user.badges || "[]"),
      stats: {
        scenariosPlayed: 0,
        totalScenarioXp: 0,
        safeOutcomes: 0,
        riskyOutcomes: 0,
        cyberScoreCategories: [],
      },
    });
  });

  app.post("/api/login", (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const password = String(req.body?.password || "");
    if (!email) return res.status(400).json({ error: "Email required" });
    if (!password) return res.status(400).json({ error: "Password required" });

    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;

    if (!user) {
      return res.status(404).json({ error: "Account not found. Please sign up first." });
    }

    if (!String(user.password || "")) {
      return res.status(401).json({ error: "Account incomplete. Please use sign up once to set password." });
    }

    if (String(user.password || "") !== password) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const stats = db.prepare(
      `SELECT
        COUNT(*) AS scenariosPlayed,
        COALESCE(SUM(xp_gain), 0) AS totalScenarioXp,
        SUM(CASE WHEN outcome LIKE '%safe%' THEN 1 ELSE 0 END) AS safeOutcomes,
        SUM(CASE WHEN outcome LIKE '%compromised%' OR outcome LIKE '%risky%' THEN 1 ELSE 0 END) AS riskyOutcomes
      FROM scenario_results
      WHERE user_id = ?`
    ).get(user.id) as any;

    const cyberScoreCategories = buildCyberScoreCategories(user.id);

    res.json({
      email: user.email,
      xp: user.xp,
      level: user.level,
      badges: JSON.parse(user.badges),
      stats: {
        scenariosPlayed: stats?.scenariosPlayed ?? 0,
        totalScenarioXp: stats?.totalScenarioXp ?? 0,
        safeOutcomes: stats?.safeOutcomes ?? 0,
        riskyOutcomes: stats?.riskyOutcomes ?? 0,
        cyberScoreCategories,
      },
    });
  });

  app.post("/api/progress", (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const { xpGain } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    
    if (!user) return res.status(404).json({ error: "User not found" });

    const newXp = user.xp + xpGain;
    const newLevel = Math.floor(newXp / 1000) + 1;

    db.prepare("UPDATE users SET xp = ?, level = ? WHERE email = ?")
      .run(newXp, newLevel, email);

    res.json({ xp: newXp, level: newLevel });
  });

  app.post("/api/log-simulation", (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const { scenario, stolenData } = req.body;
    const user = db.prepare("SELECT id FROM users WHERE email = ?").get(email) as any;
    
    if (user) {
      db.prepare("INSERT INTO simulation_logs (user_id, scenario, stolen_data) VALUES (?, ?, ?)")
        .run(user.id, scenario, JSON.stringify(stolenData));
    }
    
    res.json({ success: true });
  });

  app.post("/api/log-scenario-result", (req, res) => {
    const email = normalizeEmail(req.body?.email);
    const { scenario, xpGain = 0, outcome = "completed" } = req.body as {
      scenario?: string;
      xpGain?: number;
      outcome?: string;
    };

    if (!email || !scenario) {
      return res.status(400).json({ error: "email and scenario are required" });
    }

    const user = db.prepare("SELECT id FROM users WHERE email = ?").get(email) as any;
    if (!user) return res.status(404).json({ error: "User not found" });

    db.prepare("INSERT INTO scenario_results (user_id, scenario, xp_gain, outcome) VALUES (?, ?, ?, ?)")
      .run(user.id, scenario, xpGain, outcome);

    res.json({ success: true });
  });

  app.get("/api/user-summary", (req, res) => {
    const email = normalizeEmail(String(req.query.email || ""));
    if (!email) return res.status(400).json({ error: "email is required" });

    const user = db.prepare("SELECT id, xp, level FROM users WHERE email = ?").get(email) as any;
    if (!user) return res.status(404).json({ error: "User not found" });

    const stats = db.prepare(
      `SELECT
        COUNT(*) AS scenariosPlayed,
        COALESCE(SUM(xp_gain), 0) AS totalScenarioXp,
        SUM(CASE WHEN outcome LIKE '%safe%' THEN 1 ELSE 0 END) AS safeOutcomes,
        SUM(CASE WHEN outcome LIKE '%compromised%' OR outcome LIKE '%risky%' THEN 1 ELSE 0 END) AS riskyOutcomes
      FROM scenario_results
      WHERE user_id = ?`
    ).get(user.id) as any;

    const cyberScoreCategories = buildCyberScoreCategories(user.id);

    res.json({
      xp: user.xp,
      level: user.level,
      scenariosPlayed: stats?.scenariosPlayed ?? 0,
      totalScenarioXp: stats?.totalScenarioXp ?? 0,
      safeOutcomes: stats?.safeOutcomes ?? 0,
      riskyOutcomes: stats?.riskyOutcomes ?? 0,
      cyberScoreCategories,
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
