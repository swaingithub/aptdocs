export default function ThemeSettings() {
  return (
    <>
      <h1>Theme &amp; Settings</h1>

      <p>
        The Settings tab (gear icon) in the left sidebar contains configuration for
        your app's visual theme, data collections, state variables, and build settings.
      </p>

      <h2>Theme</h2>
      <p>Five color pickers control the app's color scheme. Changes apply to the canvas preview.</p>
      <table>
        <thead>
          <tr><th>Setting</th><th>Purpose</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Primary Color</strong></td><td>Main brand color — used for buttons and primary accents</td></tr>
          <tr><td><strong>Accent Color</strong></td><td>Secondary accent color for highlights</td></tr>
          <tr><td><strong>Background Color</strong></td><td>App screen background</td></tr>
          <tr><td><strong>Surface Color</strong></td><td>Card and container background</td></tr>
          <tr><td><strong>Text Color</strong></td><td>Default text color</td></tr>
        </tbody>
      </table>

      <h3>Font Family</h3>
      <p>Choose from three options:</p>
      <ul>
        <li><strong>Inter</strong> — Clean, modern sans-serif (default)</li>
        <li><strong>Outfit</strong> — Rounded, friendly sans-serif</li>
        <li><strong>System</strong> — Device default system font</li>
      </ul>

      <h3>Mode</h3>
      <ul>
        <li><strong>Light</strong> — Light background, dark text</li>
        <li><strong>Dark</strong> — Dark background, light text</li>
      </ul>

      <h3>Radius</h3>
      <p>Controls the border radius of cards and containers:</p>
      <ul>
        <li><strong>Compact</strong> — Small radius (4px)</li>
        <li><strong>Rounded</strong> — Medium radius (12px, default)</li>
        <li><strong>Soft</strong> — Large radius (20px)</li>
      </ul>

      <h2>Data Collections</h2>
      <p>
        See the <a href="/merchant/collections">Data Collections</a> page for full documentation.
      </p>

      <h2>State Variables</h2>
      <p>
        See the <a href="/merchant/state-variables">State Variables</a> page for full documentation.
      </p>

      <h2>Build Settings</h2>
      <p>
        The Build section configures native app builds and push notifications.
        These settings are used when publishing via the API for store deployment.
      </p>

      <h3>Native Build</h3>
      <table>
        <thead>
          <tr><th>Field</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>App ID</strong></td><td>Unique app identifier (e.g., <code>com.mycompany.myapp</code>)</td></tr>
          <tr><td><strong>Version</strong></td><td>Semantic version string (e.g., <code>1.0.0</code>)</td></tr>
          <tr><td><strong>Build Number</strong></td><td>Incrementing build number for the store</td></tr>
          <tr><td><strong>Platform</strong></td><td>Target platform: <code>android</code>, <code>ios</code>, or <code>both</code></td></tr>
          <tr><td><strong>Package Type</strong></td><td><code>apk</code>, <code>aab</code>, or <code>ios-zip</code></td></tr>
          <tr><td><strong>Environment</strong></td><td><code>development</code>, <code>staging</code>, or <code>production</code></td></tr>
        </tbody>
      </table>
      <p>
        These values are included in the exported config JSON and used by the Rust API
        when triggering EAS builds.
      </p>

      <h3>Push Notifications</h3>
      <table>
        <thead>
          <tr><th>Field</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Provider</strong></td><td><code>firebase</code>, <code>onesignal</code>, or <code>expo</code></td></tr>
          <tr><td><strong>Sender ID</strong></td><td>Firebase sender ID or equivalent provider identifier</td></tr>
          <tr><td><strong>Default Title</strong></td><td>Default notification title</td></tr>
        </tbody>
      </table>

      <h2>Deployment Settings</h2>
      <p>The config also stores deployment preferences:</p>
      <table>
        <thead>
          <tr><th>Field</th><th>Options</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>OTA Enabled</strong></td><td>Whether over-the-air updates are enabled</td></tr>
          <tr><td><strong>Channel</strong></td><td><code>dev</code>, <code>preview</code>, or <code>production</code></td></tr>
          <tr><td><strong>Android Store</strong></td><td><code>play-console</code>, <code>firebase-app-distribution</code>, or <code>manual</code></td></tr>
          <tr><td><strong>iOS Store</strong></td><td><code>app-store-connect</code>, <code>testflight</code>, or <code>manual</code></td></tr>
        </tbody>
      </table>

      <h2>Config Export</h2>
      <p>
        All settings (theme, collections, state variables, build config) are included in the
        project config JSON when you click <strong>Export</strong> in the top bar.
        The exported JSON can be re-imported to restore the full project.
      </p>
    </>
  );
}
