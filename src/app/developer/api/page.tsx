export default function API() {
  return (
    <>
      <h1>API Reference</h1>

      <p>
        The Rust API server listens on <strong>port 8080</strong>. The React dashboard
        (port 5173) proxies <code>/api</code> requests to the Rust server via a Vite proxy
        configured in <code>vite.config.ts</code>.
      </p>

      <p>
        Unless noted, all endpoints return JSON. Authentication is via
        <code>Authorization: Bearer &lt;JWT_TOKEN&gt;</code> header. The JWT is obtained
        from <code>POST /api/auth/login</code> and expires after 30 days.
      </p>

      <h2>Auth</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Request Body</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>POST</td><td><code>/api/auth/register</code></td><td><code>{'"name": "...", "email": "...", "password": "..."'}</code></td><td>Create account. Password bcrypt-hashed (12 rounds). Returns JWT.</td></tr>
          <tr><td>POST</td><td><code>/api/auth/login</code></td><td><code>{'"email": "...", "password": "..."'}</code></td><td>Authenticate. Returns <code>{'"token": "...", "user": {...}'}</code>. Token valid 30 days.</td></tr>
          <tr><td>POST</td><td><code>/api/auth/firebase</code></td><td><code>{'"firebase_token": "..."'}</code></td><td>Exchange Firebase auth token for Apt JWT.</td></tr>
        </tbody>
      </table>

      <h2>Public</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/health</code></td><td>Health check. No auth required. Returns <code>{'"status": "ok"'}</code>.</td></tr>
          <tr><td>GET</td><td><code>/api/v1/config/{'{slug}'}</code></td><td>Get published config for mobile client. In-memory cache (60s TTL). Stale-while-revalidate.</td></tr>
          <tr><td>GET</td><td><code>/api/v1/block-definitions?app_id={'{id}'}</code></td><td>List block definitions available for an app. No auth required unless app is private.</td></tr>
        </tbody>
      </table>

      <h2>Apps</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps</code></td><td>List all apps for the authenticated user.</td></tr>
          <tr><td>POST</td><td><code>/api/apps</code></td><td>Create app. Body: <code>{'"name": "...", "template": "..."'}</code>. Templates: landing, profile, ecommerce, social, blog, blank.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}</code></td><td>Get app details including current config.</td></tr>
          <tr><td>PUT</td><td><code>/api/apps/{'{id}'}</code></td><td>Update app metadata (name, platform, slug, store_url).</td></tr>
          <tr><td>DELETE</td><td><code>/api/apps/{'{id}'}</code></td><td>Delete app and all associated data (cascade: pages, blocks, settings, navigation, media, published configs).</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/download</code></td><td>Download app source as ZIP archive.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/products</code></td><td>List configured in-app products / subscriptions.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/qr</code></td><td>Get QR code for the app's public config URL (PNG).</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/qr/svg</code></td><td>Get QR code as SVG (scales to any size without quality loss).</td></tr>
        </tbody>
      </table>

      <h2>Pages (v1 Normalized Schema)</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/pages</code></td><td>List all pages for the app, ordered by sort_order.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/pages</code></td><td>Create page. Body: <code>{'"page_id": "...", "title": "...", "type": "stack"|"tabs", "attributes": {...}'}</code></td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/pages/{'{page_id}'}</code></td><td>Get page details with blocks.</td></tr>
          <tr><td>PUT</td><td><code>/api/apps/{'{id}'}/pages/{'{page_id}'}</code></td><td>Update page title, type, or attributes.</td></tr>
          <tr><td>DELETE</td><td><code>/api/apps/{'{id}'}/pages/{'{page_id}'}</code></td><td>Delete page and cascade-delete all its blocks.</td></tr>
        </tbody>
      </table>

      <h2>Blocks</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/pages/{'{page_id}'}/blocks</code></td><td>List all blocks on a page, ordered by sort_order. Returns <code>Component[]</code>.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/pages/{'{page_id}'}/blocks</code></td><td>Create block. Body: <code>{'"client_id": "...", "name": "Text", "attributes": {...}, "parent_id": null'}</code></td></tr>
          <tr><td>PUT</td><td><code>/api/apps/{'{id}'}/blocks/{'{client_id}'}</code></td><td>Update block attributes. Partial update — only specified fields are changed.</td></tr>
          <tr><td>DELETE</td><td><code>/api/apps/{'{id}'}/blocks/{'{client_id}'}</code></td><td>Delete single block.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/blocks/reorder</code></td><td>Reorder blocks on a page. Body: <code>{'"page_id": "...", "block_ids": ["id1", "id2", "id3"]'}</code></td></tr>
        </tbody>
      </table>

      <h2>Settings &amp; Navigation</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/settings</code></td><td>Get all app settings as key-value pairs.</td></tr>
          <tr><td>PUT</td><td><code>/api/apps/{'{id}'}/settings</code></td><td>Upsert settings. Body: <code>{'"key": "app_name", "value": "MyApp"'}</code>. Creates or updates the setting.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/navigation</code></td><td>Get navigation config: <code>{'"type": "stack"|"tabs", "config": {...}'}</code></td></tr>
          <tr><td>PUT</td><td><code>/api/apps/{'{id}'}/navigation</code></td><td>Update navigation config. Body: <code>{'"type": "tabs", "config": {"tabs": [...]}'}</code></td></tr>
        </tbody>
      </table>

      <h2>Media</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/media</code></td><td>List media files. Returns array of <code>{'"id", "url", "filename", "mime_type", "size_bytes", "alt_text"'}</code></td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/media</code></td><td>Upload media (multipart/form-data). Accepts PNG, JPEG, GIF, WebP.</td></tr>
          <tr><td>DELETE</td><td><code>/api/apps/{'{id}'}/media/{'{media_id}'}</code></td><td>Delete media file from server and database.</td></tr>
        </tbody>
      </table>

      <h2>Publishing &amp; Builds</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/publish</code></td><td>Publish current config as a new versioned snapshot. Invalidates the TTL cache for this app's config endpoint.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/publish</code></td><td>List all published versions with timestamps and <code>is_current</code> flag.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/builds</code></td><td>Trigger an EAS build. Body: <code>{'"platform": "android"|"ios"|"both"'}</code>. Returns build ID.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/builds</code></td><td>List all builds for the app with status.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/builds/{'{build_id}'}</code></td><td>Get build status and details.</td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/builds/{'{build_id}'}/download</code></td><td>Download completed build artifact (ZIP containing APK/IPA).</td></tr>
        </tbody>
      </table>

      <h2>Config Generation</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Body</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>POST</td><td><code>/api/v1/generate</code></td><td><code>{'"name": "...", "template": "...", "style": "..."'}</code></td><td>Generate app config from a named template. Returns full app config JSON.</td></tr>
          <tr><td>PUT</td><td><code>/api/v1/generate</code></td><td><code>{'"name": "...", "template": "...", "style": "..."'}</code></td><td>Regenerate — replaces existing app config with fresh template output.</td></tr>
        </tbody>
      </table>

      <h2>AI</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Body</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/ai/generate</code></td><td><code>{'"prompt": "..."'}</code></td><td>Generate pages from a text prompt. Uses multi-provider AI. Returns JSON with pages, blocks, and settings. Falls back to template generation if AI fails.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/agent/chat</code></td><td><code>{'"message": "...", "tools": [...]'}</code></td><td>Conversational AI agent. Tools: add_page, add_element, update_page, delete_page, set_theme, set_navigation. Executes changes server-side.</td></tr>
          <tr><td>GET</td><td><code>/api/ai/providers</code></td><td>—</td><td>List configured AI providers and their available models. No auth required.</td></tr>
        </tbody>
      </table>

      <h2>Analytics</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/analytics</code></td><td>Get analytics data. Auto-populates sample data on first request. Returns DAU, MAU, crashes, sessions, engagement, top screens.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/analytics</code></td><td>Save analytics data. Body: full metrics JSON.</td></tr>
          <tr><td>DELETE</td><td><code>/api/apps/{'{id}'}/analytics</code></td><td>Clear analytics data for the app.</td></tr>
        </tbody>
      </table>

      <h2>Push Notifications</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/push</code></td><td>Send push notification. Body: <code>{'"title", "body", "data": {...}, "tokens": [...]'}</code></td></tr>
          <tr><td>GET</td><td><code>/api/apps/{'{id}'}/push-credentials</code></td><td>Get stored push credentials for the app.</td></tr>
          <tr><td>POST</td><td><code>/api/apps/{'{id}'}/push-credentials</code></td><td>Store/update push credentials.</td></tr>
        </tbody>
      </table>

      <h2>HTMX Endpoints (Legacy Dashboard)</h2>
      <p>
        These endpoints return HTML fragments (not JSON) for the legacy dashboard served
        directly by the Rust server on port 8080.
      </p>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/languages</code></td><td>Language management panel — list languages with edit/delete per row</td></tr>
          <tr><td>POST</td><td><code>/hx/apps/{'{id}'}/languages/add</code></td><td>Add a new translation (language code + key-value pairs)</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/store-credentials</code></td><td>Store credentials management form</td></tr>
          <tr><td>POST</td><td><code>/hx/apps/{'{id}'}/store-credentials</code></td><td>Save store credentials</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/push</code></td><td>Push notification history and send form</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/app-settings</code></td><td>App configuration settings form</td></tr>
          <tr><td>POST</td><td><code>/hx/apps/{'{id}'}/app-settings</code></td><td>Update app settings</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/theme</code></td><td>Theme picker UI with color swatches</td></tr>
          <tr><td>POST</td><td><code>/hx/apps/{'{id}'}/theme</code></td><td>Update theme colors</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/billing</code></td><td>Billing page with active subscriptions and products</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/blocks</code></td><td>Reusable block library — list, delete blocks</td></tr>
          <tr><td>DELETE</td><td><code>/hx/apps/{'{id}'}/blocks</code></td><td>Delete a reusable block</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/routing</code></td><td>Routing configuration page</td></tr>
          <tr><td>GET</td><td><code>/hx/apps/{'{id}'}/ota-updates</code></td><td>OTA update history display</td></tr>
        </tbody>
      </table>

      <h2>WebSocket</h2>
      <table>
        <thead>
          <tr><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>/ws/preview/{'{app_id}'}</code></td><td>Collaborative preview WebSocket. On connect: joins the app's room. On message: parses JSON config update, broadcasts to all other clients in the room. Tracks connected users (join/leave events).</td></tr>
        </tbody>
      </table>

      <h2>Projects (Legacy Schema)</h2>
      <table>
        <thead>
          <tr><th>Method</th><th>Path</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td><code>/api/projects</code></td><td>List legacy projects (flat JSON config schema)</td></tr>
          <tr><td>POST</td><td><code>/api/projects</code></td><td>Create legacy project</td></tr>
          <tr><td>GET</td><td><code>/api/projects/{'{id}'}</code></td><td>Get project details and config</td></tr>
          <tr><td>PUT</td><td><code>/api/projects/{'{id}'}</code></td><td>Update project config</td></tr>
          <tr><td>DELETE</td><td><code>/api/projects/{'{id}'}</code></td><td>Delete project</td></tr>
          <tr><td>POST</td><td><code>/api/projects/{'{id}'}/export</code></td><td>Export project as ZIP archive</td></tr>
          <tr><td>POST</td><td><code>/api/projects/{'{id}'}/publish</code></td><td>Publish project config snapshot</td></tr>
          <tr><td>POST</td><td><code>/api/projects/{'{id}'}/build</code></td><td>Trigger EAS build for project</td></tr>
        </tbody>
      </table>

      <h2>Error Responses</h2>
      <pre>
{`// 400 Bad Request
{ "error": "Missing required field: name" }

// 401 Unauthorized
{ "error": "Invalid or expired token" }

// 404 Not Found
{ "error": "App not found" }

// 409 Conflict
{ "error": "Page ID already exists" }

// 500 Internal Server Error
{ "error": "Failed to generate app" }`}
      </pre>
    </>
  );
}
