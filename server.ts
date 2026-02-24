import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("workshop.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT,
    role TEXT
  );

  CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    quantity INTEGER,
    unit TEXT
  );

  CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    requester TEXT,
    item TEXT,
    quantity INTEGER,
    status TEXT,
    date TEXT
  );
`);

// Seed default users if table is empty
const userCount = db.prepare("SELECT count(*) as count FROM users").get() as { count: number };
if (userCount.count === 0) {
  const insert = db.prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)");
  insert.run("requester1", "password", "Requester");
  insert.run("approver1", "password", "Approver");
  insert.run("inventory1", "password", "Inventory Manager");
  console.log("Default users seeded.");
}

// Seed default inventory if table is empty
const invCount = db.prepare("SELECT count(*) as count FROM inventory").get() as { count: number };
if (invCount.count === 0) {
  const insert = db.prepare("INSERT INTO inventory (name, quantity, unit) VALUES (?, ?, ?)");
  insert.run("کابل برق", 150, "متر");
  insert.run("روغن صنعتی", 20, "لیتر");
  insert.run("پیچ و مهره", 500, "عدد");
  insert.run("الکترود جوشکاری", 10, "بسته");
  console.log("Default inventory seeded.");
}

// Seed default requests if table is empty
const reqCount = db.prepare("SELECT count(*) as count FROM requests").get() as { count: number };
if (reqCount.count === 0) {
  const insert = db.prepare("INSERT INTO requests (requester, item, quantity, status, date) VALUES (?, ?, ?, ?, ?)");
  insert.run("علی محمدی", "کابل برق", 50, "Pending", "۱۴۰۲/۰۵/۱۲");
  insert.run("رضا اسدی", "روغن صنعتی", 5, "Pending", "۱۴۰۲/۰۵/۱۳");
  insert.run("مریم حسینی", "پیچ و مهره", 200, "Approved", "۱۴۰۲/۰۵/۱۴");
  insert.run("جواد کریمی", "الکترود جوشکاری", 2, "Rejected", "۱۴۰۲/۰۵/۱۵");
  insert.run("سعید راد", "کابل برق", 10, "Approved", "۱۴۰۲/۰۵/۱۶");
  console.log("Default requests seeded.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    try {
      const user = db.prepare("SELECT * FROM users WHERE username = ? AND password = ?").get(username, password) as any;
      if (user) {
        res.json({ success: true, role: user.role });
      } else {
        res.status(401).json({ success: false, message: "نام کاربری یا رمز عبور اشتباه است." });
      }
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ success: false, message: "خطای سرور" });
    }
  });

  app.get("/api/inventory", (req, res) => {
    try {
      const items = db.prepare("SELECT * FROM inventory").all();
      res.json(items);
    } catch (error) {
      console.error("Fetch inventory error:", error);
      res.status(500).json({ message: "خطای سرور" });
    }
  });

  app.post("/api/inventory/update", (req, res) => {
    const { id, quantity } = req.body;
    try {
      const update = db.prepare("UPDATE inventory SET quantity = ? WHERE id = ?");
      const result = update.run(quantity, id);
      if (result.changes > 0) {
        res.json({ success: true });
      } else {
        res.status(404).json({ success: false, message: "کالا یافت نشد." });
      }
    } catch (error) {
      console.error("Update inventory error:", error);
      res.status(500).json({ success: false, message: "خطای سرور" });
    }
  });

  app.get("/api/stats", (req, res) => {
    try {
      const total = db.prepare("SELECT count(*) as count FROM requests").get() as { count: number };
      const pending = db.prepare("SELECT count(*) as count FROM requests WHERE status = 'Pending'").get() as { count: number };
      const approved = db.prepare("SELECT count(*) as count FROM requests WHERE status = 'Approved'").get() as { count: number };
      const rejected = db.prepare("SELECT count(*) as count FROM requests WHERE status = 'Rejected'").get() as { count: number };

      res.json({
        total: total.count,
        pending: pending.count,
        approved: approved.count,
        rejected: rejected.count
      });
    } catch (error) {
      console.error("Fetch stats error:", error);
      res.status(500).json({ message: "خطای سرور" });
    }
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
