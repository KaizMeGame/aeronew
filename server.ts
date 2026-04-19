import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Logging middleware
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });

  // Admin login API
  app.post("/api/admin/login", (req, res) => {
    console.log("Login attempt:", req.body.username);
    const { username, password } = req.body;
    
    // User provided credentials: adminkz / TuanMinh1234@
    const expectedUser = process.env.ADMIN_USERNAME || "adminkz";
    const expectedPass = process.env.ADMIN_PASSWORD || "TuanMinh1234@";
    const jwtSecret = process.env.JWT_SECRET || "default-secret";

    if (username === expectedUser && password === expectedPass) {
      const token = jwt.sign({ username, role: 'admin' }, jwtSecret, { expiresIn: '1d' });
      res.cookie('admin_auth', token, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        maxAge: 86400000 // 1 day
      });
      return res.json({ success: true, user: { username } });
    }

    res.status(401).json({ success: false, message: "Sai tài khoản hoặc mật khẩu" });
  });

  // Verify session
  app.get("/api/admin/me", (req, res) => {
    const token = req.cookies.admin_auth;
    const jwtSecret = process.env.JWT_SECRET || "default-secret";

    if (!token) return res.status(401).json({ authenticated: false });

    try {
      const decoded = jwt.verify(token, jwtSecret);
      res.json({ authenticated: true, user: decoded });
    } catch (err) {
      res.status(401).json({ authenticated: false });
    }
  });

  // Logout
  app.post("/api/admin/logout", (req, res) => {
    res.clearCookie('admin_auth');
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
