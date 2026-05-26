export default function Architecture() {
  return (
    <>
      <h1>Architecture</h1>

      <p>
        Apt follows a three-tier architecture: a <strong>React dashboard</strong> for visual
        editing, a <strong>Rust API server</strong> for persistence and config serving, and an
        <strong>Expo mobile runtime</strong> that renders the published app on-device.
      </p>

      <pre>
{`┌─────────────────┐     HTTP/REST    ┌──────────────┐     HTTP/JSON    ┌────────────────────┐
│  Dashboard       │────────────────▶│  Rust API    │────────────────▶│  Mobile App        │
│  Vite + React    │◀────────────────│  Actix-web   │◀────────────────│  Expo / RN 0.81   │
│  Redux Toolkit   │  JSON + WS      │  SQLite      │  Config fetch   │  Fetches config    │
│  Port 5173       │                 │  Port 8080   │                 │  on every launch   │
│  Drag-and-drop   │                 │  JWT Auth    │                 │  Deep-link routing │
│  page builder    │                 │  WebSocket   │                 │                    │
└─────────────────┘                 └──────────────┘                 └────────────────────┘`}
      </pre>

      <h2>Data Flow</h2>
      <ol>
        <li><strong>Dashboard</strong> communicates with the Rust API via REST endpoints (CRUD for pages, blocks, settings, navigation) and opens a WebSocket for collaborative preview. All API calls go through a Vite proxy (<code>/api</code> → <code>localhost:8080</code>).</li>
        <li><strong>AI features</strong> work through two dedicated endpoints: <code>POST /api/apps/{'{id}'}/ai/generate</code> for prompt-to-app generation and <code>POST /api/apps/{'{id}'}/agent/chat</code> for conversational tool-based editing. Both use the multi-provider AI service (<code>src/services/ai.rs</code>) with automatic fallback.</li>
        <li><strong>Config serving</strong> happens via a public endpoint <code>GET /api/v1/config/{'{slug}'}</code> with an in-memory TTL cache (60 seconds). When the dashboard publishes a new config snapshot, the cache entry for that app is invalidated.</li>
        <li><strong>Mobile runtime</strong> fetches config from the public endpoint on every launch. It supports deep-link URL routing (<code>routing.ts</code>) for push notification navigation and external links.</li>
      </ol>

      <h2>Codebase Layout</h2>
      <pre>
{`apt/
├── Cargo.toml              # Rust project
├── src/
│   ├── main.rs             # HTTP server entry point (port 8080)
│   ├── cli.rs              # CLI binary entry point (login, build, publish)
│   ├── auth.rs             # JWT registration, login, Firebase sync
│   ├── models.rs           # All data types
│   ├── api/                # 20 REST + WS endpoint files
│   ├── db/                 # SQLite operations (11 files)
│   └── services/           # Core business logic (6 files)
├── frontend/
│   ├── package.json        # React + Vite + Redux Toolkit
│   └── src/                # App components, store, types
├── mobile-expo/
│   ├── app.json            # Expo SDK 54 config
│   └── src/apt/            # Runtime, blocks, routing
├── static/                 # Legacy HTML dashboard
├── railway.json            # Railway deployment config
└── .env                    # Environment variables`}
      </pre>

      <h2>Key Design Decisions</h2>

      <h3>Dual Schema (Legacy + Normalized)</h3>
      <p>
        The original schema stored everything as a flat JSON blob (<code>projects.config</code>,
        <code>projects.screens</code>). The v1 schema normalizes into separate tables with
        foreign keys and proper constraints. Both coexist — the React dashboard primarily uses
        the normalized v1 schema, while some legacy features still use the flat schema.
      </p>

      <h3>Multi-Provider AI with Automatic Fallback</h3>
      <p>
        AI features support five providers: OpenAI, Groq, Gemini, OpenRouter, and Ollama.
        The <code>src/services/ai.rs</code> module tries providers in priority order and falls
        back automatically. If all providers fail, the system falls back to Handlebars-based
        template generation.
      </p>

      <h3>In-Memory Config Cache</h3>
      <p>
        The public config endpoint (<code>src/api/config.rs</code>) uses a
        <code>HashMap</code> + <code>Mutex</code> cache with 60s TTL and
        stale-while-revalidate headers. This handles high read loads from mobile clients
        without hitting SQLite on every request.
      </p>

      <h3>WebSocket Collaborative Preview</h3>
      <p>
        The preview system (<code>src/services/preview.rs</code>) uses a shared broadcast
        channel per app ID. Each connected WebSocket client publishes config changes to all
        other clients in the same room. The system tracks connected users and broadcasts join/leave events.
      </p>

      <h3>Dual Dashboard</h3>
      <p>
        Two dashboard options exist: a modern React single-page application (Vite, port 5173)
        and a legacy HTMX-powered dashboard served directly by the Rust server
        (<code>src/api/htmx.rs</code>, port 8080). Both share the same database and can be
        used interchangeably.
      </p>

      <h2>Database Schema</h2>
      <pre>
{`users              — id, email, password_hash, name, created_at
projects           — id, user_id, name, config, screens, theme, timestamps (legacy)
generated_apps     — id, user_id, app_name, zip_path, config, slug, platform, store_url
builds             — id, project_id, user_id, platform, status, output_file, created_at

# Normalized v1 schema
app_settings       — id, app_id, key, value, updated_at (UNIQUE app_id+key)
pages              — id, app_id, page_id, title, type, attributes, is_published, timestamps
blocks             — id, page_id, client_id, name, attributes, parent_id, sort_order
block_definitions  — id, app_id, name, label, category, icon, schema, is_active
navigation         — id, app_id, type, config, updated_at
published_configs  — id, app_id, version, config, published_at, is_current
media              — id, app_id, url, filename, mime_type, size_bytes, alt_text`}
      </pre>
    </>
  );
}
