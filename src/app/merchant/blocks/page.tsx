export default function Blocks() {
  return (
    <>
      <h1>Blocks Reference</h1>

      <p>
        Apt has 22 block types organized into 4 categories: Layout, Content, Forms, and Data.
        Additionally, 15 e-commerce block presets are available.
      </p>

      <h2>Layout Blocks</h2>
      <p>Layout blocks arrange and contain other blocks. They have a <code>flexDirection</code> style and can hold children.</p>

      <table>
        <thead>
          <tr><th>Block</th><th>Default Styles</th><th>Properties</th><th>Children</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Container</strong></td>
            <td><code>display:flex, flexDirection:column, padding:12, gap:8</code></td>
            <td>—</td>
            <td>Yes — any blocks</td>
          </tr>
          <tr>
            <td><strong>Grid</strong></td>
            <td><code>display:grid, padding:12, gap:12</code></td>
            <td><code>gridCols</code> (number, default 2)</td>
            <td>Yes — any blocks</td>
          </tr>
          <tr>
            <td><strong>Card</strong></td>
            <td><code>display:flex, flexDirection:column, padding:16, gap:8, borderRadius:12, backgroundColor:#fff</code></td>
            <td>—</td>
            <td>Yes — any blocks</td>
          </tr>
          <tr>
            <td><strong>Tabs</strong></td>
            <td><code>display:flex, flexDirection:column</code></td>
            <td><code>tabHeaders</code> (string[], default <code>['Tab 1', 'Tab 2']</code>), <code>activeTab</code> (number, default 0)</td>
            <td>Yes — each tab is a container holding its own children</td>
          </tr>
        </tbody>
      </table>

      <h2>Content Blocks</h2>
      <p>Content blocks display information: text, images, media, and decorative elements.</p>

      <table>
        <thead>
          <tr><th>Block</th><th>Default Styles</th><th>Properties</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Heading</strong></td>
            <td><code>fontSize:18, fontWeight:700, color:#1e293b</code></td>
            <td><code>value</code> (string) — heading text</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Text</strong></td>
            <td><code>fontSize:14, color:#64748b</code></td>
            <td><code>value</code> (string) — paragraph text</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Image</strong></td>
            <td><code>borderRadius:8</code></td>
            <td><code>src</code> (string) — image URL</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Video</strong></td>
            <td><code>borderRadius:8</code></td>
            <td><code>src</code> (string) — video file URL</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Icon</strong></td>
            <td><code>color:#6366f1</code></td>
            <td><code>iconName</code> (string, e.g. "Heart"), <code>iconSize</code> (number, default 24)</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Divider</strong></td>
            <td><code>margin:12 0, borderBottom:1px solid #cbd5e1</code></td>
            <td>—</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Carousel</strong></td>
            <td>—</td>
            <td><code>src</code> (string) — comma-separated image URLs</td>
            <td>—</td>
          </tr>
          <tr>
            <td><strong>Banner</strong></td>
            <td>—</td>
            <td><code>value</code> (heading text), <code>placeholder</code> (subtitle text), <code>src</code> (background image URL)</td>
            <td>—</td>
          </tr>
        </tbody>
      </table>

      <h2>Form Blocks</h2>
      <p>Form blocks let users input data. They can have <code>onChange</code> actions.</p>

      <table>
        <thead>
          <tr><th>Block</th><th>Default Styles</th><th>Properties</th><th>Default Action</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Button</strong></td>
            <td><code>backgroundColor:#6366f1, color:#fff, padding:10px 16, borderRadius:8, fontWeight:500, fontSize:14</code></td>
            <td><code>value</code> (string) — button text</td>
            <td><code>onClick: none</code></td>
          </tr>
          <tr>
            <td><strong>Input</strong></td>
            <td>—</td>
            <td><code>placeholder</code> (string, default "Type...")</td>
            <td><code>onChange: none</code></td>
          </tr>
          <tr>
            <td><strong>Textarea</strong></td>
            <td>—</td>
            <td><code>placeholder</code> (string, default "Text...")</td>
            <td><code>onChange: none</code></td>
          </tr>
          <tr>
            <td><strong>Select</strong></td>
            <td>—</td>
            <td><code>options</code> (string[], default <code>['Option 1', 'Option 2']</code>)</td>
            <td><code>onChange: none</code></td>
          </tr>
          <tr>
            <td><strong>Checkbox</strong></td>
            <td>—</td>
            <td>—</td>
            <td><code>onChange: none</code></td>
          </tr>
          <tr>
            <td><strong>Switch</strong></td>
            <td>—</td>
            <td>—</td>
            <td><code>onChange: none</code></td>
          </tr>
        </tbody>
      </table>

      <h2>Data Blocks</h2>
      <p>Data blocks render information from collections or external sources.</p>

      <table>
        <thead>
          <tr><th>Block</th><th>Default Styles</th><th>Properties</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Table</strong></td>
            <td>—</td>
            <td><code>dataSource</code> (string) — collection name, <code>columns</code> (string[]) — visible columns</td>
          </tr>
          <tr>
            <td><strong>List</strong></td>
            <td>—</td>
            <td><code>dataSource</code> (string) — collection name</td>
          </tr>
          <tr>
            <td><strong>Chart</strong></td>
            <td>—</td>
            <td><code>chartType</code> ("bar" | "line" | "pie")</td>
          </tr>
          <tr>
            <td><strong>Map</strong></td>
            <td>—</td>
            <td><code>mapLocation</code> (string, e.g. "Cupertino, CA")</td>
          </tr>
        </tbody>
      </table>

      <h2>E-Commerce Presets</h2>
      <p>15 pre-built e-commerce blocks with realistic content, sample images, prices, and actions.</p>

      <h3>Product Display</h3>
      <table>
        <thead>
          <tr><th>Block</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Product Card</strong></td><td>Product image, name, price ($59.99), and "Add to Cart" button with toast notification</td></tr>
          <tr><td><strong>Product Grid (2x2)</strong></td><td>4 product cards in a grid: Running Shoes ($129), Wireless Earbuds ($79), Leather Bag ($189), Sunglasses ($159)</td></tr>
          <tr><td><strong>Product Detail</strong></td><td>Large image, thumbnail row, product title, rating (4.5★), price ($79.99), description, and CTA</td></tr>
          <tr><td><strong>Featured Scroll</strong></td><td>Horizontal scrolling row: Smart Watch ($199), Backpack ($89), Camera ($549)</td></tr>
        </tbody>
      </table>

      <h3>Shopping</h3>
      <table>
        <thead>
          <tr><th>Block</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Cart Item</strong></td><td>Product image, name, price, and quantity stepper (-/1/+) with delete icon</td></tr>
          <tr><td><strong>Order Summary</strong></td><td>Subtotal ($59.99), Shipping (Free), Total ($59.99), with "Proceed to Checkout" button and toast action</td></tr>
          <tr><td><strong>Quantity Stepper</strong></td><td>Minus (-), count display, plus (+) control in a row</td></tr>
        </tbody>
      </table>

      <h3>Navigation &amp; Search</h3>
      <table>
        <thead>
          <tr><th>Block</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Search Bar</strong></td><td>Search icon + input field with placeholder "Search products..."</td></tr>
          <tr><td><strong>Category Grid</strong></td><td>4 categories in a 4-column row: Electronics, Fashion, Home, Sports with themed icons</td></tr>
          <tr><td><strong>Bottom Tab Nav</strong></td><td>5-tab bottom bar: Home, Search, Cart, Wishlist, Profile with outlined icons</td></tr>
        </tbody>
      </table>

      <h3>Marketing</h3>
      <table>
        <thead>
          <tr><th>Block</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Promo Banner</strong></td><td>Full-width banner with gradient overlay, "Big Sale" heading, "Up to 50% off" subtitle, and "Shop Now" CTA</td></tr>
          <tr><td><strong>Color Swatches</strong></td><td>Row of 6 color circles: Red, Blue, Green, Black, White, Pink</td></tr>
          <tr><td><strong>Size Picker</strong></td><td>5 size buttons: S, M, L, XL, XXL in a row</td></tr>
        </tbody>
      </table>

      <h2>Action Types</h2>
      <p>All interactive elements (Button, Input, Textarea, Select, Checkbox, Switch) can have actions attached. The actions are configured in the <strong>Actions</strong> tab of the Right Inspector.</p>
      <table>
        <thead>
          <tr><th>Type</th><th>When Fired</th><th>Configuration</th></tr>
        </thead>
        <tbody>
          <tr><td><code>navigate</code></td><td>On click / change</td><td>Target page ID (select from dropdown)</td></tr>
          <tr><td><code>state</code></td><td>On click / change</td><td>State key name + new value</td></tr>
          <tr><td><code>script</code></td><td>On click / change</td><td>JavaScript code (runs via <code>new Function()</code>)</td></tr>
          <tr><td><code>toast</code></td><td>On click / change</td><td>Toast message text</td></tr>
          <tr><td><code>modal</code></td><td>On click</td><td>Modal content (can include HTML)</td></tr>
          <tr><td><code>db_add</code></td><td>On click</td><td>Collection name + data formula</td></tr>
          <tr><td><code>db_delete</code></td><td>On click</td><td>Collection name</td></tr>
          <tr><td><code>none</code></td><td>—</td><td>No action (default)</td></tr>
        </tbody>
      </table>

      <h2>Text Interpolation</h2>
      <p>
        In any text value (headings, text blocks, button labels), you can use templating
        to insert dynamic values:
      </p>
      <ul>
        <li><code>{'{state.varName}'}</code> — Inserts the current value of a global state variable</li>
        <li><code>{'{collection.name.length}'}</code> — Inserts the number of records in a collection</li>
      </ul>
      <p>
        These are evaluated at render time in the standalone HTML export. For example,
        a heading with value <code>Tasks ({'{tasks.length}'})</code> shows
        <code>Tasks (4)</code> if the <code>tasks</code> collection has 4 records.
      </p>
    </>
  );
}
