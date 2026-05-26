export default function GettingStarted() {
  return (
    <>
      <h1>Getting Started</h1>

      <p>
        Apt is a visual mobile app builder. You design your app in the browser-based
        editor, then publish it as a standalone HTML file or deploy it through the API.
        No coding required.
      </p>

      <h2>Create an Account</h2>
      <p>
        Open the Apt editor in your browser at <code>http://localhost:5173</code>.
        You start on the editor screen immediately — no landing page.
      </p>
      <ol>
        <li>Click the <strong>user icon</strong> (person silhouette) in the top-right corner of the editor.</li>
        <li>An auth modal appears. Click <strong>"No account? Register"</strong> at the bottom.</li>
        <li>Enter your <strong>name</strong>, <strong>email</strong>, and <strong>password</strong>.</li>
        <li>Click <strong>Register</strong>. Your account is created and you are logged in automatically.</li>
        <li>To log in later, use the same modal with your email and password.</li>
      </ol>
      <blockquote>
        Your login token is stored in your browser's localStorage as <code>apt_token</code>
        and sent with every API request. It expires after 30 days. Click your avatar
        (colored circle with your initial) to log out.
      </blockquote>

      <h2>Your First App</h2>
      <p>
        When you first open the editor, it loads a default template called
        <strong>"My Mobile App"</strong>. This gives you a starting point with:
      </p>
      <ul>
        <li>One page called <strong>"Home"</strong></li>
        <li>A header with your app name and a menu icon</li>
        <li>Welcome text and a two-column feature grid with cards</li>
        <li>No data collections or state variables</li>
      </ul>
      <p>You can edit this app immediately or load a different template.</p>

      <h3>Load a Different Template</h3>
      <p>
        Click the <strong>Projects tab</strong> (folder icon) in the left sidebar.
        Below your user info, click one of the template buttons:
      </p>
      <ul>
        <li><strong>Load Inventory Dashboard</strong> — A simple feature showcase with cards and icons</li>
        <li><strong>Load Task Tracker</strong> — A fully functional task management board with data collections, state variables, form inputs, a dynamic table, and custom JavaScript actions</li>
      </ul>
      <blockquote>
        The Task Tracker template is a great way to learn about Apt's data features.
        It shows how collections, global states, forms, and actions work together.
      </blockquote>

      <h2>Editor Tour</h2>
      <p>The editor has four main areas:</p>
      <table>
        <thead>
          <tr><th>Area</th><th>What it does</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Top Bar</strong></td><td>App name (click to edit), Export, Import, Publish buttons, user avatar/login</td></tr>
          <tr><td><strong>Left Sidebar</strong></td><td>Four tabs: Components (block toolbox), Pages (screen list), Settings (theme, data, build), Projects (account, save, templates)</td></tr>
          <tr><td><strong>Center Canvas</strong></td><td>Phone-shaped preview of your app. Drag to reorder, click to select blocks</td></tr>
          <tr><td><strong>Right Inspector</strong></td><td>Appears when a block is selected. Has three sub-tabs: Design (styles), Content (properties), Actions (behaviors)</td></tr>
        </tbody>
      </table>

      <h2>Save Your Work</h2>
      <p>There are two ways to save:</p>
      <ul>
        <li><strong>Autosave</strong> — Your work is saved automatically to your browser's localStorage as you make changes. It is restored when you reopen the editor.</li>
        <li><strong>Cloud Save</strong> — In the Projects tab, click <strong>Save</strong> to persist to the server. Use <strong>Save As</strong> to create a new project copy.</li>
      </ul>

      <h2>Publish</h2>
      <p>
        When your app is ready, click the <strong>Publish</strong> button in the top bar.
        The editor attempts to generate your app via the API. If the API is unavailable,
        it falls back to <strong>standalone HTML export</strong> — a single self-contained
        HTML file that works in any browser.
      </p>

      <h2>Keyboard Shortcuts</h2>
      <table>
        <thead>
          <tr><th>Key</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr><td><kbd>Ctrl+S</kbd></td><td>Save to cloud (if logged in)</td></tr>
          <tr><td><kbd>Delete</kbd></td><td>Delete selected element</td></tr>
          <tr><td><kbd>Escape</kbd></td><td>Deselect current element / close modals</td></tr>
        </tbody>
      </table>
    </>
  );
}
