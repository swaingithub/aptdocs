export default function Publishing() {
  return (
    <>
      <h1>Publishing</h1>

      <p>
        Apt provides two ways to publish your app: <strong>API-based generation</strong>
        (for deployment via the Rust server) and <strong>standalone HTML export</strong>
        (a single self-contained file that works anywhere). The editor tries the API first
        and falls back to HTML export if the API is unavailable.
      </p>

      <h2>Publish Button</h2>
      <p>
        Click the <strong>Publish</strong> button (sparkle icon) in the top bar to generate
        your app. What happens:
      </p>
      <ol>
        <li>The editor compiles the full project config (app name, pages, elements, collections, state, theme, settings) into a JSON payload.</li>
        <li>It calls <code>POST /api/v1/generate</code> with the config.</li>
        <li>If the API responds successfully, the generated source is downloaded as a ZIP file.</li>
        <li>If the API fails or is unreachable, the editor falls back to <strong>standalone HTML export</strong>.</li>
      </ol>
      <blockquote>
        The publish button currently uses the legacy API (<code>api.generateApp()</code>).
        For the v1 normalized API, use <code>POST /api/apps/{'{id}'}/publish</code> with
        your app ID.
      </blockquote>

      <h2>Standalone HTML Export</h2>
      <p>
        The standalone compiler (<code>StandaloneCompiler.ts</code>, 620 lines) generates a
        complete, self-contained HTML file that includes everything needed to run your app:
      </p>

      <h3>What's Included</h3>
      <ul>
        <li><strong>Tailwind CSS</strong> (via CDN) — All utility classes for styling</li>
        <li><strong>Lucide Icons</strong> (via CDN) — All icon types available in your app</li>
        <li><strong>Your full app config</strong> — Embedded as a JSON object in the HTML</li>
        <li><strong>A complete runtime engine</strong> that handles:
          <ul>
            <li>Page rendering and navigation (<code>navigate(pageId)</code>)</li>
            <li>Element-to-HTML compilation for all 22 block types</li>
            <li>State management (<code>state</code> object with reactivity)</li>
            <li>Local database via localStorage (key: <code>apt_&lt;appName&gt;_db</code>)</li>
            <li>Collection CRUD with helper methods (<code>.add()</code>, <code>.delete()</code>)</li>
            <li>Action dispatch for navigate, state, toast, modal, script, db_add, db_delete</li>
            <li>Custom script execution via <code>new Function()</code></li>
            <li>Text interpolation for <code>{'{state.var}'}</code> and <code>{'{collection.length}'}</code></li>
            <li>Dynamic icon rendering from Lucide</li>
            <li>Toast notification UI and modal dialog UI</li>
          </ul>
        </li>
      </ul>

      <h3>How to Use the HTML Export</h3>
      <ol>
        <li>Click <strong>Publish</strong> in the editor top bar.</li>
        <li>If the API is unavailable, the browser downloads an <code>index.html</code> file automatically.</li>
        <li>Open the file in any browser — it works offline, no server required.</li>
        <li>Share the file with testers, host it on any static hosting (Vercel, Netlify, GitHub Pages), or open it locally.</li>
      </ol>

      <h2>Export / Import Config</h2>
      <p>
        For backup and transfer, use the JSON export/import feature:
      </p>

      <h3>Export</h3>
      <ol>
        <li>Click <strong>Export</strong> in the top bar.</li>
        <li>Your browser downloads a <code>.json</code> file containing the entire project:
          <ul>
            <li>App name</li>
            <li>All pages with all elements, their styles, properties, and actions</li>
            <li>All collections with fields and records</li>
            <li>All state variables with defaults</li>
            <li>Theme configuration</li>
            <li>Build, push, and deployment settings</li>
          </ul>
        </li>
      </ol>

      <h3>Import</h3>
      <ol>
        <li>Click <strong>Import</strong> in the top bar.</li>
        <li>Select a previously exported <code>.json</code> file from your computer.</li>
        <li>The project is loaded into the editor, replacing the current project.</li>
      </ol>
      <blockquote>
        Import works with any valid Apt project JSON. It's a full restore — you get back
        every page, element, collection, state, and setting exactly as exported.
      </blockquote>

      <h2>Cloud Save</h2>
      <p>
        When logged in, you can save your project to the server:
      </p>
      <ul>
        <li><strong>Save</strong> — In the Projects tab, click "Save". Creates or updates the project on the server via the API. If the project already has an ID, it updates in place. Otherwise, creates a new project.</li>
        <li><strong>Save As</strong> — Always creates a new project on the server, leaving the original unchanged.</li>
      </ul>
      <p>
        Saved projects appear in the Projects tab list. Each entry shows the project name,
        last updated date, and buttons to Open or Delete.
      </p>

      <h2>Autosave (Local)</h2>
      <p>
        Your work is automatically saved to the browser's localStorage under the key
        <code>apt_studio_autosave</code> on every change. When you reopen the editor,
        the autosave is restored automatically.
      </p>
      <blockquote>
        Autosave preserves your work across browser sessions. Clearing your browser
        localStorage will remove the autosave. Use Export or Cloud Save for permanent
        backups.
      </blockquote>

      <h2>Standalone HTML Capabilities</h2>
      <p>The generated HTML file is surprisingly capable. It includes:</p>

      <table>
        <thead>
          <tr><th>Feature</th><th>Supported</th></tr>
        </thead>
        <tbody>
          <tr><td>Page navigation</td><td>Yes — stack-based, <code>navigate(pageId)</code></td></tr>
          <tr><td>State variables</td><td>Yes — full read/write with text interpolation</td></tr>
          <tr><td>Data collections</td><td>Yes — CRUD via localStorage</td></tr>
          <tr><td>Button actions</td><td>Yes — navigate, state, toast, modal, script, db_add, db_delete</td></tr>
          <tr><td>Form inputs</td><td>Yes — input, textarea, select, checkbox, switch</td></tr>
          <tr><td>Custom JavaScript</td><td>Yes — <code>script</code> action type with <code>new Function()</code></td></tr>
          <tr><td>Icons</td><td>Yes — full Lucide icon set via CDN</td></tr>
          <tr><td>Tailwind CSS</td><td>Yes — full utility classes via CDN</td></tr>
          <tr><td>Dynamic tables</td><td>Yes — bound to collections</td></tr>
          <tr><td>Images</td><td>Yes — external URLs</td></tr>
          <tr><td>Toasts / Modals</td><td>Yes — built-in UI components</td></tr>
          <tr><td>Offline</td><td>Partially — Tailwind/Lucide CDNs require internet on first load</td></tr>
        </tbody>
      </table>
    </>
  );
}
