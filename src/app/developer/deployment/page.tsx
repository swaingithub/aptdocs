export default function Deployment() {
  return (
    <>
      <h1>Deployment</h1>

      <p>
        Apt can be deployed to any cloud provider that supports Rust binaries. The project
        includes a <code>railway.json</code> for one-click deployment on Railway.
      </p>

      <h2>Railway</h2>
      <p>
        The <code>railway.json</code> uses the nixpacks builder:
      </p>
      <pre>
{`{
  "build": {
    "builder": "nixpacks",
    "buildCommand": "cargo build --release"
  },
  "deploy": {
    "startCommand": "./target/release/apt-server",
    "healthcheckPath": "/api/health"
  }
}`}
      </pre>
      <p>
        Connect your GitHub repo to Railway, set environment variables, and it deploys
        automatically on push. The health check ensures Railway restarts the server if it
        becomes unresponsive.
      </p>

      <h2>Environment Variables</h2>
      <pre>
{`# Database (SQLite file path)
DATABASE_URL=sqlite://data.db

# Auth
JWT_SECRET=your-secret-key-min-32-chars
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}

# AI Providers (at least one required for AI features)
OPENAI_API_KEY=sk-...
GROQ_API_KEY=gsk_...
GEMINI_API_KEY=...
OPENROUTER_API_KEY=sk-or-...
OLLAMA_HOST=http://localhost:11434

# App
SITE_URL=https://your-app.com
PORT=8080`}
      </pre>

      <h2>Local Development</h2>
      <pre>
{`# Start API server (port 8080)
cargo run

# Or explicitly
cargo run -- serve

# CLI tool
cargo run -- login user@email.com
cargo run -- doctor
cargo run -- project list

# Build production binary
cargo build --release`}
      </pre>

      <h2>Frontend Deployment</h2>
      <pre>
{`cd frontend
npm install
npm run build     # → dist/ (static files)
npm run preview   # Preview production build

# Deploy dist/ to any static host (Vercel, Netlify, Cloudflare Pages)
# The Vite proxy only works in dev mode.
# In production, configure your reverse proxy to route /api to :8080.`}
      </pre>

      <h2>Mobile App Deployment (EAS Builds)</h2>
      <pre>
{`cd mobile-expo
npm install

# Development build
npx expo start

# Production build
npx eas build --platform android
npx eas build --platform ios

# Submit to stores
npx eas submit --platform android
npx eas submit --platform ios`}
      </pre>

      <h2>Reverse Proxy Configuration (Nginx)</h2>
      <pre>
{`# /api → Rust server :8080
# /* → static frontend dist/
# /ws → Rust WebSocket :8080

server {
    listen 80;
    server_name your-app.com;

    location /api/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
    }

    location /ws/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    location / {
        root /var/www/apt-frontend/dist;
        try_files $uri $uri/ /index.html;
    }
}`}
      </pre>

      <h2>System Requirements</h2>
      <table>
        <thead>
          <tr><th>Component</th><th>Requirement</th></tr>
        </thead>
        <tbody>
          <tr><td>Rust</td><td>1.75+ (for actix-web 4.4)</td></tr>
          <tr><td>Node</td><td>18+ for frontend, 20+ recommended for mobile-expo</td></tr>
          <tr><td>Expo CLI</td><td>Latest (<code>npx expo</code>)</td></tr>
          <tr><td>SQLite</td><td>Bundled (no system installation required)</td></tr>
          <tr><td>RAM</td><td>256 MB minimum (512 MB+ recommended for build tasks)</td></tr>
          <tr><td>Disk</td><td>~100 MB for binary, + storage for uploaded media</td></tr>
        </tbody>
      </table>
    </>
  );
}
