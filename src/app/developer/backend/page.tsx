export default function Backend() {
  return (
    <>
      <h1>Backend (Rust API)</h1>

      <p>
        The backend is an <strong>Actix-web 4.4</strong> HTTP server with two binary entry points:
        <code>src/main.rs</code> (the API server, port 8080) and <code>src/cli.rs</code> (a CLI
        tool for project management and builds). Data persistence uses <strong>SQLite</strong>
        via <code>rusqlite 0.31</code> with the <code>bundled</code> feature.
      </p>

      <h2>Entry Points</h2>

      <h3>main.rs (API Server)</h3>
      <p>
        Initializes SQLite (creates tables if missing via <code>db::initialize_database</code>),
        sets up CORS, JWT middleware, and registers all routes. Listens on <code>0.0.0.0:8080</code>.
      </p>
      <pre>
{`#[actix_web::main]
async fn main() -> std::io::Result<()> {
    dotenv().ok();
    let pool = init_db();
    HttpServer::new(move || {
        App::new()
            .app_data(...)
            .service(health)
            .service(register)
            .service(login)
            .service(firebase_auth)
            .service(fetch_config)
            .service(block_definitions)
            .service(generate_app)
            .service(regenerate_app)
            .service(get_apps)
            .service(create_app)
            .service(update_app)
            .service(delete_app)
            // ... 40+ more route registrations
    })
    .bind("0.0.0.0:8080")?
    .run()
    .await
}`}
      </pre>

      <h3>cli.rs (CLI Tool)</h3>
      <p>
        Uses <code>clap 4</code> for argument parsing. Commands:
      </p>
      <table>
        <thead>
          <tr><th>Command</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>apt login &lt;email&gt;</code></td><td>Authenticate with server, stores JWT in <code>~/.apt/credentials</code></td></tr>
          <tr><td><code>apt logout</code></td><td>Clear stored credentials</td></tr>
          <tr><td><code>apt whoami</code></td><td>Show current authenticated user email</td></tr>
          <tr><td><code>apt init &lt;name&gt;</code></td><td>Scaffold a new project from template</td></tr>
          <tr><td><code>apt project list | get | create | delete</code></td><td>Manage projects</td></tr>
          <tr><td><code>apt build &lt;project_id&gt;</code></td><td>Trigger an EAS build</td></tr>
          <tr><td><code>apt publish &lt;project_id&gt;</code></td><td>Generate and download source ZIP</td></tr>
          <tr><td><code>apt doctor</code></td><td>Check system prerequisites (Node, Rust, Expo CLI)</td></tr>
          <tr><td><code>apt sdk</code></td><td>Manage target SDK version</td></tr>
        </tbody>
      </table>

      <h2>Modules</h2>

      <h3>API (src/api/)</h3>
      <p>20 modules handling HTTP routes, request parsing, and response serialization:</p>
      <table>
        <thead>
          <tr><th>File</th><th>Routes</th><th>Purpose</th></tr>
        </thead>
        <tbody>
          <tr><td><code>mod.rs</code></td><td>—</td><td>Route registration in <code>configure_routes()</code></td></tr>
          <tr><td><code>apps.rs</code></td><td>7</td><td>CRUD for generated_apps, download ZIP, products, QR</td></tr>
          <tr><td><code>blocks.rs</code></td><td>5</td><td>CRUD for blocks on pages, reorder</td></tr>
          <tr><td><code>builds.rs</code></td><td>4</td><td>Create EAS build, list builds, get status, download artifact</td></tr>
          <tr><td><code>config.rs</code></td><td>1</td><td>Public config serving with TTL cache</td></tr>
          <tr><td><code>generate.rs</code></td><td>2</td><td>Generate app from template (POST), regenerate (PUT)</td></tr>
          <tr><td><code>health.rs</code></td><td>1</td><td><code>GET /api/health</code> — no auth required</td></tr>
          <tr><td><code>media.rs</code></td><td>3</td><td>Upload, list, delete media files</td></tr>
          <tr><td><code>navigation.rs</code></td><td>2</td><td>Get/update navigation config</td></tr>
          <tr><td><code>pages.rs</code></td><td>4</td><td>CRUD for pages</td></tr>
          <tr><td><code>projects.rs</code></td><td>6</td><td>CRUD for legacy projects + export</td></tr>
          <tr><td><code>publish.rs</code></td><td>2</td><td>Publish config, list published versions</td></tr>
          <tr><td><code>push.rs</code></td><td>1</td><td>Send push notification</td></tr>
          <tr><td><code>qr.rs</code></td><td>2</td><td>Get QR code (PNG + SVG)</td></tr>
          <tr><td><code>settings.rs</code></td><td>2</td><td>Get/update app settings</td></tr>
          <tr><td><code>agent.rs</code></td><td>1</td><td>AI agent chat with tool calling</td></tr>
          <tr><td><code>ai.rs</code></td><td>2</td><td>AI page generation + provider list</td></tr>
          <tr><td><code>analytics.rs</code></td><td>3</td><td>Get/save/delete analytics data</td></tr>
          <tr><td><code>htmx.rs</code></td><td>12</td><td>HTMX fragments for legacy dashboard</td></tr>
          <tr><td><code>preview.rs</code></td><td>1</td><td>WebSocket endpoint for collaborative preview</td></tr>
        </tbody>
      </table>

      <h3>Database (src/db/)</h3>
      <p>11 files, one per domain table plus initialization:</p>
      <table>
        <thead>
          <tr><th>File</th><th>Primary operations</th></tr>
        </thead>
        <tbody>
          <tr><td><code>mod.rs</code></td><td>Database pool initialization, table creation DDL</td></tr>
          <tr><td><code>users.rs</code></td><td>Create user, find by email, find by ID</td></tr>
          <tr><td><code>projects.rs</code></td><td>CRUD for projects (legacy flat schema)</td></tr>
          <tr><td><code>apps.rs</code></td><td>CRUD for generated_apps</td></tr>
          <tr><td><code>pages.rs</code></td><td>CRUD for pages, filter by app_id</td></tr>
          <tr><td><code>blocks.rs</code></td><td>CRUD for blocks, get by page_id, delete by page_id, reorder</td></tr>
          <tr><td><code>settings.rs</code></td><td>Upsert / get settings by app_id and key</td></tr>
          <tr><td><code>navigation.rs</code></td><td>Upsert / get navigation config</td></tr>
          <tr><td><code>publish.rs</code></td><td>Insert published version, get current, list versions</td></tr>
          <tr><td><code>media.rs</code></td><td>Insert, list, delete media records</td></tr>
          <tr><td><code>analytics.rs</code></td><td>Get, save, delete analytics data (stored in app_settings)</td></tr>
        </tbody>
      </table>

      <h3>Services (src/services/)</h3>
      <table>
        <thead>
          <tr><th>File</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>ai.rs</code></td><td>Multi-provider AI chat. Builds a system prompt with the current app config, calls provider APIs in priority order (OpenAI → Groq → Gemini → OpenRouter → Ollama). Routes tool calls back to API handlers. ~300 lines.</td></tr>
          <tr><td><code>app_generator.rs</code></td><td>Scaffolds Expo projects from Handlebars templates. Downloads npm packages, generates source files including App.tsx, app.json, and config files. Compresses output as ZIP.</td></tr>
          <tr><td><code>builder.rs</code></td><td>EAS build pipeline integration. Manages build queue, communicates with Expo EAS API, tracks build status updates. Supports Android and iOS targets with configurable profiles.</td></tr>
          <tr><td><code>preview.rs</code></td><td>WebSocket collaborative preview. Maintains a shared broadcast channel per app ID. Tracks connected clients, broadcasts config diffs and cursor positions. ~150 lines.</td></tr>
          <tr><td><code>qr_generator.rs</code></td><td>QR code generation using the <code>qrcode</code> crate. Generates both PNG (via <code>image</code> crate) and SVG output.</td></tr>
          <tr><td><code>templates.rs</code></td><td>Project template definitions. Stores template metadata (name, description) and the Handlebars template content for the app generator.</td></tr>
        </tbody>
      </table>

      <h2>AI Provider Architecture (services/ai.rs)</h2>
      <p>
        The AI system supports five providers with automatic fallback:
      </p>
      <pre>
{`Priority order:
  1. OpenAI (OPENAI_API_KEY)  → GPT-4o Mini / GPT-4o
  2. Groq   (GROQ_API_KEY)    → Llama 3.1 8B / Mixtral 8x7B / Llama 3.3 70B
  3. Gemini (GEMINI_API_KEY)  → Gemini 3.5 Flash / Gemini 2.5 Pro
  4. OpenRouter (OPENROUTER_API_KEY) → Universal fallback (200+ models)
  5. Ollama (OLLAMA_HOST)     → Local models (Llama 3.2, Mistral, Phi-3)

Each provider implements the same ChatProvider trait:
  - build_request(messages, tools) → HTTP request
  - parse_response(body) → ChatResponse { message, tool_calls }
  - List available models via GET /api/ai/providers`}
      </pre>

      <h2>Auth System (src/auth.rs)</h2>
      <p>
        JWT-based authentication with three endpoints:
      </p>
      <ul>
        <li><code>POST /api/auth/register</code> — Creates user with bcrypt-hashed password, returns JWT</li>
        <li><code>POST /api/auth/login</code> — Validates credentials, returns JWT (valid for 30 days)</li>
        <li><code>POST /api/auth/firebase</code> — Exchange Firebase auth token for a JWT</li>
      </ul>
      <p>
        JWT middleware extracts the <code>Authorization: Bearer &lt;token&gt;</code> header
        and attaches the user ID to the request. Public endpoints (health, config, block definitions)
        skip auth. <code>jsonwebtoken 9</code> crate handles token signing/verification with HS256.
      </p>

      <h2>Key Dependencies</h2>
      <pre>
{`actix-web 4.4       — HTTP/2 with Brotli/Gzip/Zstd compression
actix-ws            — WebSocket upgrade and session management
rusqlite 0.31       — SQLite (bundled feature, no system dep)
serde / serde_json  — JSON serialization for all API types
jsonwebtoken 9      — JWT creation and validation (HS256)
bcrypt 0.16         — Password hashing (12 rounds)
handlebars 5.1      — Template rendering for app generation
qrcode 0.14         — QR code generation (PNG + SVG output)
reqwest 0.11        — HTTP client for EAS Build API and AI providers
zip 0.6             — Source archive creation for downloads
clap 4              — CLI argument parser
dotenv              — Environment variable loading from .env
uuid 1              — Unique ID generation (apps, builds, media)
tokio               — Async runtime for Actix and WebSocket`}
      </pre>
    </>
  );
}
