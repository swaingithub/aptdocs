export default function Mobile() {
  return (
    <>
      <h1>Mobile Runtime</h1>

      <p>
        The mobile runtime is an <strong>Expo SDK 54</strong> project built with
        <strong>React Native 0.81</strong> and TypeScript. It fetches the app configuration
        from the Rust API server and renders pages dynamically at runtime.
      </p>

      <h2>Project Structure</h2>
      <pre>
{`mobile-expo/
├── app.json                 # Expo SDK 54 config, splash screen, icon
├── app.config.ts            # EAS Build config with plugins
├── package.json             # RN 0.81, Expo ~54, React Navigation
├── tsconfig.json
├── App.tsx                  # Root — fetches config on mount, renders AptView or ECommerceApp
└── src/
    ├── types.ts             # Shared types (AppConfig, Screen, Component, Theme)
    ├── apt/
    │   ├── AptView.tsx       # Main renderer — builds navigation from config
    │   ├── ConfigContext.tsx  # React context holding parsed app config
    │   ├── runtime.tsx        # Block renderer — maps block names to RN components
    │   ├── routing.ts        # Deep-link URL matching engine
    │   └── components/
    │       ├── Blocks.tsx     # All 12 block type implementations
    │       └── tabs.tsx       # Tab bar navigation component
    └── ecommerce/
        ├── ECommerceApp.tsx   # E-commerce shell with category-based navigation
        └── data.ts            # Sample product data (images, prices, categories)`}
      </pre>

      <h2>Startup Flow</h2>
      <ol>
        <li><strong>App.tsx</strong> mounts and calls <code>fetchConfig(slug)</code> → <code>GET /api/v1/config/{'{slug}'}</code></li>
        <li>Config is parsed from JSON into typed <code>AppConfig</code> structure</li>
        <li>Config is provided to the component tree via <code>ConfigContext</code></li>
        <li><strong>AptView.tsx</strong> reads the config and creates a React Navigation structure:
          <ul>
            <li>If <code>navigation.type === "tabs"</code>: creates a bottom tab navigator with each screen as a tab</li>
            <li>If <code>navigation.type === "stack"</code>: creates a stack navigator with screens pushed in order</li>
          </ul>
        </li>
        <li>Each screen is rendered by <strong>runtime.tsx</strong>, which maps block names to React Native elements</li>
      </ol>

      <blockquote>
        If the config has <code>ecommerce: true</code>, <code>App.tsx</code> renders
        <code>ECommerceApp.tsx</code> instead, which provides a category-based shopping
        experience with its own navigation structure.
      </blockquote>

      <h2>Runtime Block Renderer (runtime.tsx)</h2>
      <p>
        The runtime maps component <code>name</code> strings to React Native elements:
      </p>
      <pre>
{`function renderBlock(block: Component): JSX.Element {
  switch (block.name) {
    case "Text":
      return <Text style={block.attributes}>{block.attributes.content}</Text>
    case "Heading":
      return <Text style={{ fontSize: levels[block.attributes.level] }}>
               {block.attributes.content}
             </Text>
    case "Image":
      return <Image source={{ uri: block.attributes.source }}
               style={{ width, height, borderRadius }} />
    case "Button":
      return <TouchableOpacity onPress={() => handleAction(block.attributes.action)}>
               <Text>{block.attributes.title}</Text>
             </TouchableOpacity>
    case "Card":
      return <View style={cardStyle}>{/* image, title, subtitle */}</View>
    case "List":
      return <FlatList data={block.attributes.items}
               renderItem={({ item }) => renderBlock(item)} />
    case "Column":
      return <View style={{ flexDirection: "column", gap }}>{children}</View>
    case "Row":
      return <View style={{ flexDirection: "row", gap }}>{children}</View>
    // ... ScrollView, Spacer, Map, TextInput
  }
}`}
      </pre>

      <h2>Block Type Reference</h2>
      <table>
        <thead>
          <tr><th>Block Name</th><th>RN Element</th><th>Key Attributes</th></tr>
        </thead>
        <tbody>
          <tr><td><code>Text</code></td><td><code>&lt;Text&gt;</code></td><td><code>content</code>, <code>fontSize</code>, <code>fontWeight</code>, <code>color</code>, <code>textAlign</code></td></tr>
          <tr><td><code>Heading</code></td><td><code>&lt;Text&gt;</code></td><td><code>content</code>, <code>level</code> (1–3, maps to 24/20/16px)</td></tr>
          <tr><td><code>Image</code></td><td><code>&lt;Image&gt;</code></td><td><code>source</code> (uri), <code>width</code>, <code>height</code>, <code>borderRadius</code></td></tr>
          <tr><td><code>Button</code></td><td><code>&lt;TouchableOpacity&gt;</code></td><td><code>title</code>, <code>action</code> (navigate/open_url/custom), <code>actionValue</code></td></tr>
          <tr><td><code>TextInput</code></td><td><code>&lt;TextInput&gt;</code></td><td><code>placeholder</code>, <code>defaultValue</code>, <code>multiline</code></td></tr>
          <tr><td><code>Card</code></td><td><code>&lt;View&gt;</code></td><td><code>image</code>, <code>title</code>, <code>subtitle</code>, <code>borderRadius</code>, <code>elevation</code></td></tr>
          <tr><td><code>List</code></td><td><code>&lt;FlatList&gt;</code></td><td><code>items</code> (array), <code>renderItem</code> (template block)</td></tr>
          <tr><td><code>Column</code></td><td><code>&lt;View&gt;</code> (flex)</td><td><code>gap</code>, <code>padding</code>, children</td></tr>
          <tr><td><code>Row</code></td><td><code>&lt;View&gt;</code> (flex)</td><td><code>gap</code>, <code>padding</code>, children</td></tr>
          <tr><td><code>ScrollView</code></td><td><code>&lt;ScrollView&gt;</code></td><td>children</td></tr>
          <tr><td><code>Spacer</code></td><td><code>&lt;View&gt;</code></td><td><code>height</code> / <code>width</code></td></tr>
          <tr><td><code>Map</code></td><td><code>&lt;MapView&gt;</code></td><td><code>latitude</code>, <code>longitude</code>, <code>zoom</code></td></tr>
        </tbody>
      </table>

      <h2>Action Handling</h2>
      <p>
        Interactive blocks use <code>handleAction(action, value)</code> defined in
        <code>runtime.tsx</code>:
      </p>
      <pre>
{`function handleAction(action: string, value: string) {
  switch (action) {
    case "navigate":
      navigation.navigate(value)  // value = page ID
      break
    case "open_url":
      Linking.openURL(value)      // value = URL string
      break
    case "custom":
      // Custom event — app-defined behavior
      EventEmitter.emit(value)
      break
  }
}`}
      </pre>

      <h2>Deep-Link Routing (routing.ts)</h2>
      <p>
        The routing engine maps incoming URLs to app screens:
      </p>
      <pre>
{`// Example URL: apt://product/5
// routing.ts parses this and navigates to product detail for ID 5

interface RouteMatch {
  screen: string
  params: Record<string, string>
}

function matchRoute(url: string, routes: Route[]): RouteMatch | null {
  for (const route of routes) {
    const match = matchPattern(route.pattern, url)
    if (match) return { screen: route.screen, params: match }
  }
  return null
}`}
      </pre>
      <p>
        This enables push notification deep links (e.g., tapping a notification navigates
        to a specific screen) and external URL scheme integration.
      </p>

      <h2>E-Commerce Feature</h2>
      <p>
        When the config includes <code>ecommerce: true</code>, the app renders
        <code>ECommerceApp.tsx</code> which provides:
      </p>
      <ul>
        <li>Category-based navigation (categories listed horizontally as chips)</li>
        <li>Product listing with images, prices, and add-to-cart buttons</li>
        <li>Sample product data in <code>data.ts</code> with 10+ products across 4 categories</li>
      </ul>

      <h2>Dependencies</h2>
      <pre>
{`react-native 0.81           — Mobile framework
expo ~54                    — Expo SDK
@react-navigation/native    — Navigation container
@react-navigation/native-stack  — Stack navigator
@react-navigation/bottom-tabs   — Tab navigator
react-native-maps           — MapView component
react-native-safe-area-context  — Safe area insets
@react-native-async-storage/async-storage  — AsyncStorage (unused import, legacy)`}
      </pre>

      <h2>Config Fetching</h2>
      <p>
        On each launch, the app fetches config from:
      </p>
      <pre>
{`GET /api/v1/config/{app_slug}

Response: {
  "pages": [...],       // Array of Screen
  "components": {...},  // Record<screen_id, Component[]>
  "navigation": {...},  // { type: "stack" | "tabs", config: {...} }
  "theme": {...},       // { primary, background, text }
  "settings": {...}     // Key-value app settings
}

Caching: Server-side in-memory cache with 60s TTL
         Stale-while-revalidate for resilience`}
      </pre>
    </>
  );
}
