export default function EditorLayout() {
  return (
    <>
      <h1>Editor Layout</h1>

      <p>
        The Apt editor is a single-screen workspace. All editing happens in one view
        with three panels and a toolbar. There is no separate dashboard home page —
        you land directly in the editor.
      </p>

      <pre>
{`┌──────────────────────────────────────────────────────────────┐
│  TOP BAR                                                      │
│  [◇ App Name]  [Export] [Import] [Publish]    [👤 User]      │
├───────┬──────────────────────────────────────┬────────────────┤
│LEFT   │                                      │ RIGHT          │
│SIDEBAR│         CANVAS                        │ INSPECTOR      │
│(324px)│    ┌──────────────────────────┐      │ (280px)        │
│       │    │    PHONE FRAME            │      │ Only shows     │
│ Tabs: │    │   ┌────────────────────┐  │      │ when element   │
│ [≡]   │    │   │   VIEWPORT         │  │      │ is selected    │
│ Comps │    │   │   (white bg)       │  │      │                │
│ [📄]  │    │   │   Elements         │  │      │  [Design]      │
│ Pages │    │   │   render here      │  │      │  [Content]     │
│ [⚙]  │    │   │                    │  │      │  [Actions]     │
│ Sets  │    │   └────────────────────┘  │      │                │
│ [📁]  │    │   [___________________]   │      │                │
│ Proj  │    │   phone home button       │      │                │
│       │    └──────────────────────────┘      │                │
└───────┴──────────────────────────────────────┴────────────────┘`}
      </pre>

      <h2>Top Bar</h2>
      <p>
        The top bar is a 48px strip with the following controls, left to right:
      </p>
      <ul>
        <li><strong>App name</strong> — An editable text input. Click it to rename your app. Changes update the state in real time.</li>
        <li><strong>Export</strong> — Downloads your entire project as a JSON file. Useful for backups or sharing.</li>
        <li><strong>Import</strong> — Upload a previously exported JSON file to restore a project.</li>
        <li><strong>Publish</strong> — Generates your app (via API or standalone HTML). See the Publishing section.</li>
        <li><strong>User avatar / Login</strong> — Shows a colored circle with your first initial when logged in, or a person icon to open the auth modal.</li>
      </ul>

      <h2>Left Sidebar</h2>
      <p>
        Four tabs, each with a large icon button on the left edge. Click a tab to switch.
      </p>

      <h3>Components Tab (Layers icon)</h3>
      <p>
        This is the block toolbox. It has two sections:
      </p>
      <ul>
        <li><strong>Elements</strong> — 22 block types organized into 4 categories:
          <ul>
            <li><strong>Layout</strong> — Container, Grid, Card, Tabs</li>
            <li><strong>Content</strong> — Heading, Text, Image, Video, Icon, Divider, Carousel, Banner</li>
            <li><strong>Forms</strong> — Button, Input, Textarea, Select, Checkbox, Switch</li>
            <li><strong>Data</strong> — Table, List, Chart, Map</li>
          </ul>
          Each block type shows a colored icon and label. Click a block to add it to the current page.
        </li>
        <li><strong>E-Commerce Blocks</strong> — 15 pre-built blocks organized into 4 categories:
          Product Display, Shopping, Navigation &amp; Search, Marketing.
        </li>
      </ul>

      <h3>Pages Tab (FileText icon)</h3>
      <p>
        Lists all pages in your app. Each page shows:
      </p>
      <ul>
        <li>File icon and page name</li>
        <li><strong>HOME</strong> badge (green) on the home page</li>
        <li>Set-as-home button (house icon) — appears on non-home pages</li>
        <li>Delete button (trash icon)</li>
      </ul>
      <p>
        At the bottom, a text input + plus button lets you <strong>add a new page</strong>.
        Enter a name and click the plus button. The new page appears with no elements.
      </p>

      <h3>Settings Tab (Gear icon)</h3>
      <p>
        Four sub-sections, all visible at once:
      </p>
      <ul>
        <li><strong>Theme</strong> — Color pickers for Primary, Accent, Background, Surface, and Text colors. Font family selector (Inter, Outfit, System). Light/Dark mode toggle. Radius selector (Compact, Rounded, Soft).</li>
        <li><strong>Data Collections</strong> — Add and manage named collections with custom fields and records.</li>
        <li><strong>State Variables</strong> — Add global state variables with name, type (string/number/boolean), and default value.</li>
        <li><strong>Build</strong> — Native build configuration (app ID, version, build number, platform target) and push notification provider settings.</li>
      </ul>

      <h3>Projects Tab (Folder icon)</h3>
      <p>
        Shows your user info (avatar, name, email) when logged in. Below that:
      </p>
      <ul>
        <li><strong>Save</strong> — Creates or updates your project on the server</li>
        <li><strong>Save As</strong> — Creates a new project copy on the server</li>
        <li><strong>Project list</strong> — Each project shows name, last updated date, and Open / Delete buttons</li>
        <li><strong>Load Template</strong> buttons — Load the Inventory Dashboard or Task Tracker template</li>
      </ul>

      <h2>Center Canvas</h2>
      <p>
        The canvas shows a phone-shaped frame (max 375px wide) with a white viewport area.
        Elements render inside this viewport in the order they appear in the page.
        When you select an element, it gets a purple border.
      </p>
      <p>
        At the bottom of the canvas, a home button indicator shows the device's navigation bar.
        When in Play Mode, a toolbar appears here with an "Exit play mode" button.
      </p>

      <h2>Right Inspector Panel</h2>
      <p>
        This panel only appears when you have selected an element on the canvas. It has three sub-tabs:
      </p>
      <ul>
        <li><strong>Design</strong> — Edit CSS styles: width, height, padding, margin, background color, border radius, border, font size, font weight, text color, box shadow, flex direction, alignment, gap. Changes apply live.</li>
        <li><strong>Content</strong> — Edit the element's specific properties. For a heading, this is the text value. For a button, it's the button text. For an image, it's the source URL. The fields shown depend on the element type.</li>
        <li><strong>Actions</strong> — Configure what happens when the user interacts with the element. See the Blocks Reference for available action types.</li>
      </ul>

      <h2>Play Mode (Preview)</h2>
      <p>
        Toggle Play Mode (currently triggered programmatically) to preview your app without
        editing chrome. In Play Mode:
      </p>
      <ul>
        <li>No selection outlines, badges, or context action buttons</li>
        <li>Buttons, inputs, selects, and switches become interactive</li>
        <li>Actions fire — navigation, toasts, state changes, custom scripts</li>
        <li>State variable values are tracked and reflected via <code>{'{state.varName}'}</code> text interpolation</li>
        <li>A toolbar appears at the bottom of the canvas with an "Exit play mode" button</li>
      </ul>
    </>
  );
}
