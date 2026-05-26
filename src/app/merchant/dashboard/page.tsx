export default function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>

      <p>
        The dashboard is the main interface for building and managing your mobile app.
        It runs in the browser (port 5173 in development) and communicates with the Apt
        API server (port 8080) through a proxy configured in Vite.
      </p>

      <h2>Home Screen: My Apps</h2>
      <p>
        When you log in, you see a list of all your apps. Each app card shows:
      </p>
      <ul>
        <li><strong>App name and slug</strong> — The slug is used in the public config URL</li>
        <li><strong>Created / Updated dates</strong> — When the app was created and last modified</li>
        <li><strong>Platform badge</strong> — iOS, Android, or both</li>
        <li><strong>Quick actions</strong> — Open the editor, trigger a build, or delete the app</li>
      </ul>
      <p>
        Click <strong>Create App</strong> to start a new project from a template.
        The app is initialized on the server and opens in the editor automatically.
      </p>

      <h2>App Editor Layout</h2>
      <p>When you open an app, the editor screen has three panels:</p>

      <h3>Left Sidebar — Pages</h3>
      <p>
        This panel lists all pages (screens) in your app. The first page in the list is the
        home screen (the one the app opens to). You can:
      </p>
      <ul>
        <li><strong>Add a page</strong> — Click "Add Page", enter a unique page ID. The new page appears at the bottom of the list.</li>
        <li><strong>Rename</strong> — Click a page name to edit it inline.</li>
        <li><strong>Delete</strong> — Remove the page and all its blocks. A confirmation dialog prevents accidents.</li>
        <li><strong>Reorder</strong> — Drag pages up and down. The order determines the sequence in navigation (stack) or tab positions (tabs).</li>
        <li><strong>Set active page</strong> — Click a page to load it into the canvas and start editing.</li>
      </ul>

      <h3>Center — Canvas</h3>
      <p>
        The canvas shows a phone-shaped frame that previews the selected page. Blocks render
        inside this frame in the order they appear. Use the canvas to:
      </p>
      <ul>
        <li><strong>Select</strong> — Click a block to highlight it. A blue border indicates selection. The properties panel updates to show that block's settings.</li>
        <li><strong>Drag to reorder</strong> — Grab a block and drag it above or below other blocks to change the vertical order.</li>
        <li><strong>Delete</strong> — Select a block and press the delete key or click the trash icon.</li>
      </ul>

      <h3>Right Panel — Components &amp; Properties</h3>
      <p>
        This panel has two modes depending on whether a block is selected:
      </p>
      <ul>
        <li><strong>No selection</strong> — Shows the block library. Click a block type to add it to the bottom of the page, or drag it onto the canvas at a specific position.</li>
        <li><strong>Block selected</strong> — Shows property editors for the selected block. Change text content, colors, dimensions, images, actions, and more. Properties update live on the canvas.</li>
      </ul>

      <h2>Preview Mode</h2>
      <p>
        Toggle <strong>Preview</strong> in the toolbar to switch from edit mode to a simulated
        device experience. In preview mode:
      </p>
      <ul>
        <li>Blocks become interactive — buttons respond to taps, scroll views scroll, form fields accept input</li>
        <li>Navigation between pages works via stack push/pop or tab switching</li>
        <li>The block selection and editing UI is hidden</li>
        <li>Exit preview mode to resume editing</li>
      </ul>
      <blockquote>
        Preview mode uses the same rendering logic as the mobile runtime, so what you see
        in preview is what users will see on their devices.
      </blockquote>

      <h2>Saving and Exporting</h2>
      <ul>
        <li><strong>Save</strong> — Persists all changes to the server (pages, blocks, settings). The server validates and stores them in SQLite.</li>
        <li><strong>Export</strong> — Downloads the full app configuration as a JSON file. Useful for backups or inspecting the raw config.</li>
        <li><strong>Publish</strong> — Creates a versioned snapshot for mobile clients (see Publishing section).</li>
      </ul>

      <h2>Keyboard Shortcuts</h2>
      <table>
        <thead>
          <tr><th>Key</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr><td><kbd>Ctrl+S</kbd></td><td>Save changes</td></tr>
          <tr><td><kbd>Delete</kbd> / <kbd>Backspace</kbd></td><td>Delete selected block</td></tr>
          <tr><td><kbd>Escape</kbd></td><td>Deselect current block</td></tr>
        </tbody>
      </table>
    </>
  );
}
