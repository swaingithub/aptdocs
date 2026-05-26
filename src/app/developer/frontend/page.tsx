export default function Frontend() {
  return (
    <>
      <h1>Frontend (Dashboard)</h1>

      <p>
        The dashboard is a <strong>React 19</strong> single-page application built with
        <strong>Vite 8</strong> and <strong>TypeScript 6.1</strong>. State is managed with
        <strong>Redux Toolkit</strong>. It runs on port 5173 in development and proxies
        <code>/api</code> requests to the Rust server on port 8080.
      </p>

      <h2>Project Structure</h2>
      <pre>
{`frontend/
├── index.html              # Vite SPA entry (mounts #root)
├── vite.config.ts          # React plugin + /api proxy to :8080
├── package.json            # React 19, Redux TK, TypeScript 6
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── src/
    ├── main.tsx             # ReactDOM.createRoot, mounts <App />
    ├── App.tsx              # Main component (routing, actions, state)
    ├── App.css              # Global styles (layout, panels, canvas)
    ├── apiClient.ts         # Typed fetch wrapper (apps, projects, pages, etc.)
    ├── types.ts             # Primary types (Component, Screen, AppConfig, Project, etc.)
    ├── types/
    │   └── index.ts         # Additional type definitions
    ├── store/
    │   └── index.ts         # Redux Toolkit slice (builder state)
    ├── initialTemplates.ts  # Template block presets (6 templates)
    ├── ecommerceBlocks.ts   # E-commerce block presets (5 blocks)
    └── components/
        ├── Canvas.tsx        # Visual page builder with drag-and-drop
        ├── Sidebar.tsx       # Left panel: pages list + management
        ├── ComponentsPanel.tsx  # Right panel: block library + properties
        ├── AppSettings.tsx   # App settings panel (name, theme, nav)
        └── phoneFrame.tsx    # Phone device frame wrapper`}
      </pre>

      <h2>Redux Store (store/index.ts)</h2>
      <p>
        A single Redux Toolkit slice manages the full editor state:
      </p>
      <pre>
{`interface BuilderState {
  project: Project | null;          // Current project metadata
  screens: Screen[];                 // All pages/screens
  components: Record<string, Component[]>;  // Blocks keyed by screen ID
  selectedComponent: string | null;  // Currently selected block client_id
  previewMode: boolean;              // Canvas preview vs edit mode
}

Reducers:
  setProject, setScreens, setComponents
  addComponent, updateComponent, removeComponent, reorderComponents
  selectComponent, setPreviewMode
  addScreen, updateScreen, removeScreen, reorderScreens`}
      </pre>

      <h2>App.tsx — Main Component</h2>
      <p>
        The root component handles the full editing experience:
      </p>
      <ul>
        <li><strong>Route determination</strong> — Shows the canvas editor or settings panel based on state</li>
        <li><strong>Action dispatcher</strong> — <code>handleAction(type, payload)</code> processes all user interactions:
          <ul>
            <li><code>ADD_PAGE</code> / <code>DELETE_PAGE</code> / <code>RENAME_PAGE</code> / <code>REORDER_PAGES</code></li>
            <li><code>ADD_COMPONENT</code> / <code>UPDATE_COMPONENT</code> / <code>DELETE_COMPONENT</code> / <code>REORDER_COMPONENTS</code></li>
            <li><code>SET_FAVORITES</code> / <code>TOGGLE_PREVIEW</code> / <code>LOAD_TEMPLATE</code></li>
            <li><code>SAVE</code> (persists to API) / <code>PUBLISH</code> / <code>EXPORT</code> / <code>GENERATE_AI</code></li>
          </ul>
        </li>
        <li><strong>Template loading</strong> — Quick-start templates from <code>initialTemplates.ts</code> and <code>ecommerceBlocks.ts</code></li>
        <li><strong>API integration</strong> — Uses <code>apiClient.ts</code> for all server communication</li>
      </ul>

      <h2>Canvas.tsx — Page Builder</h2>
      <p>
        The canvas is a drag-and-drop visual editor wrapped in a phone frame
        (<code>phoneFrame.tsx</code>). Key behaviors:
      </p>
      <ul>
        <li>Renders blocks in order based on <code>sort_order</code> field</li>
        <li>Supports drag-to-reorder with visual drop indicators</li>
        <li>Click-to-select with blue border highlight</li>
        <li>Block properties editable in the right panel</li>
        <li>Preview mode hides editing UI and makes blocks interactive</li>
      </ul>

      <h2>apiClient.ts</h2>
      <p>
        A centralized API client with typed methods:
      </p>
      <pre>
{`interface AppClient {
  // Apps
  getApps(): Promise<App[]>
  createApp(data: CreateAppRequest): Promise<App>
  getApp(id: string): Promise<App>
  updateApp(id: string, data: Partial<App>): Promise<App>
  deleteApp(id: string): Promise<void>

  // Pages (v1 normalized schema)
  getPages(appId: string): Promise<Page[]>
  createPage(appId: string, data: CreatePageRequest): Promise<Page>
  deletePage(appId: string, pageId: string): Promise<void>

  // Blocks
  getBlocks(appId: string, pageId: string): Promise<Block[]>
  createBlock(appId: string, data: CreateBlockRequest): Promise<Block>
  updateBlock(appId: string, clientId: string, data: Partial<Block>): Promise<Block>
  deleteBlock(appId: string, clientId: string): Promise<void>
  reorderBlocks(appId: string, data: ReorderRequest): Promise<void>

  // Settings, Navigation, Media, Builds, AI Chat...
}`}
      </pre>

      <h2>Types</h2>
      <p>
        The dashboard defines types in two locations:
      </p>
      <ul>
        <li><code>types.ts</code> — Core types: <code>Component</code> (client_id, name, attributes, children), <code>Screen</code> (id, title, type), <code>AppConfig</code>, <code>Project</code>, <code>Theme</code>, <code>BlockDefinition</code></li>
        <li><code>types/index.ts</code> — Additional types for API requests/responses</li>
      </ul>
      <pre>
{`interface Component {
  client_id: string;       // Unique per-block ID (UUID)
  name: string;            // Block type: "Text", "Image", "Button", etc.
  attributes: Record<string, any>;  // Block properties (content, style, action)
  parent_id?: string;      // For nesting inside Column/Row
  children?: Component[];  // Nested children (alternative to parent_id)
}

interface Screen {
  screen_id: string;       // Unique ID used for navigation routing
  title: string;           // Display name in sidebar
  type: string;            // "stack" | "tabs" (page type)
  attributes?: Record<string, any>;
}`}
      </pre>

      <h2>Templates</h2>
      <p>
        <strong>initialTemplates.ts</strong> — 6 full-page templates: LandingPage, Profile,
        ECommerce, Social, Blog, Blank. Each exports pages with pre-configured blocks.
      </p>
      <p>
        <strong>ecommerceBlocks.ts</strong> — 5 reusable e-commerce block presets:
        ProductGrid, ProductCard, CategoryList, ShoppingCart, Checkout. These include sample
        product data and realistic layouts.
      </p>

      <h2>Build &amp; Dev</h2>
      <pre>
{`npm install       # Install all dependencies
npm run dev       # Vite dev server on :5173, proxies /api to :8080
npm run build     # Production build → dist/
npm run preview   # Preview production build locally`}
      </pre>
    </>
  );
}
