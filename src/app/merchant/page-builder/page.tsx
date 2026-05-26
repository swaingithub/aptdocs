export default function PageBuilder() {
  return (
    <>
      <h1>Page Builder</h1>

      <p>
        The page builder is the center canvas in the Apt editor. Every page is a vertical
        stack of <strong>elements</strong> (blocks). Each element has a <strong>type</strong>,
        <strong>styles</strong>, <strong>properties</strong>, and optional <strong>actions</strong>.
      </p>

      <h2>Managing Pages</h2>
      <p>
        Switch to the <strong>Pages tab</strong> (file icon) in the left sidebar to manage
        your app's screens.
      </p>

      <h3>Add a Page</h3>
      <ol>
        <li>In the Pages tab, type a page name in the text input at the bottom.</li>
        <li>Click the <strong>plus (+)</strong> button or press <kbd>Enter</kbd>.</li>
        <li>The new page appears in the list with zero elements. It becomes the active page in the canvas.</li>
      </ol>

      <h3>Delete a Page</h3>
      <ol>
        <li>Hover over the page you want to delete in the Pages tab.</li>
        <li>Click the <strong>trash icon</strong> that appears on the right.</li>
        <li>If this is the only page, deletion is blocked — you must have at least one page.</li>
        <li>If the deleted page was active, the first remaining page becomes active.</li>
      </ol>

      <h3>Set the Home Page</h3>
      <p>
        The home page is the first screen users see when they open your app.
        It is marked with a <strong>green HOME badge</strong> in the pages list.
      </p>
      <ol>
        <li>Hover over a page that is NOT the current home page.</li>
        <li>Click the <strong>house icon</strong> that appears.</li>
        <li>The HOME badge moves to this page.</li>
      </ol>

      <blockquote>
        Page order in the list matters — it determines the navigation order.
        There is no drag-to-reorder in the current version, so plan your page
        order when creating them.
      </blockquote>

      <h2>Adding Elements</h2>
      <p>
        Switch to the <strong>Components tab</strong> (layers icon) in the left sidebar.
        This shows the element toolbox.
      </p>

      <h3>Add from Toolbox</h3>
      <ol>
        <li>Browse the toolbox categories: Layout, Content, Forms, Data.</li>
        <li>Each block type shows a label with a colored icon (Layout=indigo, Content=teal, Forms=amber, Data=red).</li>
        <li>Click any block type to add it to the current page.</li>
        <li>The element appears at the bottom of the page or as a child of the currently selected container element.</li>
        <li>The new element is automatically selected so you can edit it immediately.</li>
      </ol>

      <h3>Add E-Commerce Blocks</h3>
      <ol>
        <li>Scroll down in the Components tab to the <strong>E-Commerce Blocks</strong> section.</li>
        <li>Choose from 15 pre-built blocks in 4 categories: Product Display, Shopping, Navigation &amp; Search, Marketing.</li>
        <li>Click any block to add it to the current page.</li>
      </ol>

      <blockquote>
        E-commerce blocks are full-featured presets with realistic content, images,
        styling, and actions (e.g., "Add to Cart" buttons with toast notifications).
        They come with sample data built in.
      </blockquote>

      <h2>Selecting Elements</h2>
      <ul>
        <li><strong>Click</strong> an element on the canvas to select it. A purple border appears around it.</li>
        <li>Selected elements show a <strong>type badge</strong> in the top-left corner (e.g., "button", "heading", "container").</li>
        <li><strong>Context action buttons</strong> appear at the top-right of the selected element: Move Up, Move Down, Duplicate, Delete.</li>
        <li>When selected, the <strong>Right Inspector panel</strong> opens with three tabs: Design, Content, Actions.</li>
        <li>Press <kbd>Escape</kbd> or click the canvas background to deselect.</li>
      </ul>

      <h2>Editing Properties</h2>
      <p>
        With an element selected, use the Right Inspector panel:
      </p>

      <h3>Design Tab</h3>
      <p>Edit the element's visual appearance:</p>
      <ul>
        <li><strong>Dimensions</strong> — Width, Height</li>
        <li><strong>Spacing</strong> — Padding, Margin</li>
        <li><strong>Colors</strong> — Background Color, Text Color</li>
        <li><strong>Typography</strong> — Font Size, Font Weight</li>
        <li><strong>Border</strong> — Border Radius, Border</li>
        <li><strong>Layout</strong> — Flex Direction, Align Items, Justify Content, Gap</li>
        <li><strong>Effects</strong> — Box Shadow</li>
      </ul>
      <p>Changes apply to the canvas immediately.</p>

      <h3>Content Tab</h3>
      <p>Edit the element's data properties. The fields shown depend on the element type:</p>
      <ul>
        <li><strong>Heading / Text / Button</strong> — Text value</li>
        <li><strong>Image</strong> — Image source URL</li>
        <li><strong>Input</strong> — Placeholder text</li>
        <li><strong>Select</strong> — Options list</li>
        <li><strong>Table / List</strong> — Data source (collection name), columns</li>
        <li><strong>Chart</strong> — Chart type (bar, line, pie)</li>
        <li><strong>Map</strong> — Location</li>
        <li><strong>Icon</strong> — Icon name, icon size</li>
        <li><strong>Tabs</strong> — Tab headers</li>
        <li><strong>Grid</strong> — Number of columns</li>
        <li><strong>Video</strong> — Video source URL</li>
        <li><strong>Carousel</strong> — Comma-separated image URLs</li>
        <li><strong>Banner</strong> — Heading, placeholder text, image URL</li>
      </ul>

      <h3>Actions Tab</h3>
      <p>Configure what happens when the user interacts with the element:</p>
      <ul>
        <li><strong>Button</strong> — <code>onClick</code> action</li>
        <li><strong>Input / Textarea / Select / Checkbox / Switch</strong> — <code>onChange</code> action</li>
      </ul>
      <p>Available action types:</p>
      <table>
        <thead>
          <tr><th>Action Type</th><th>Description</th><th>Parameters</th></tr>
        </thead>
        <tbody>
          <tr><td><code>navigate</code></td><td>Go to another page</td><td>Target page ID</td></tr>
          <tr><td><code>state</code></td><td>Update a global state variable</td><td>State key, state value</td></tr>
          <tr><td><code>script</code></td><td>Run custom JavaScript</td><td>Code string (executed with <code>new Function()</code>)</td></tr>
          <tr><td><code>toast</code></td><td>Show a temporary notification</td><td>Toast text</td></tr>
          <tr><td><code>modal</code></td><td>Show a modal dialog</td><td>Modal content (HTML string)</td></tr>
          <tr><td><code>db_add</code></td><td>Add a record to a collection</td><td>Collection name, data (formula string)</td></tr>
          <tr><td><code>db_delete</code></td><td>Delete a record from a collection</td><td>Collection name</td></tr>
          <tr><td><code>none</code></td><td>No action (default)</td><td>—</td></tr>
        </tbody>
      </table>

      <h2>Reordering Elements</h2>
      <ol>
        <li>Select an element on the canvas.</li>
        <li>Click the <strong>Move Up</strong> (arrow up) or <strong>Move Down</strong> (arrow down) button in its context toolbar.</li>
        <li>The element swaps position with its adjacent sibling. If it is in a nested container, it moves within that container's children.</li>
      </ol>
      <blockquote>
        The current version does not support drag-and-drop reordering.
        Use the arrow buttons to adjust element order.
      </blockquote>

      <h2>Duplicating Elements</h2>
      <ol>
        <li>Select an element on the canvas.</li>
        <li>Click the <strong>Duplicate</strong> (copy) button in its context toolbar.</li>
        <li>The element and all its children are cloned with new IDs and inserted directly after the original.</li>
      </ol>

      <h2>Deleting Elements</h2>
      <ol>
        <li>Select an element on the canvas.</li>
        <li>Click the <strong>Delete</strong> (trash) button in its context toolbar, or press <kbd>Delete</kbd> / <kbd>Backspace</kbd>.</li>
        <li>If the deleted element was selected, the selection is cleared.</li>
      </ol>

      <h2>Nesting Elements</h2>
      <p>
        Layout elements (Container, Grid, Card, Tabs) can contain child elements.
        To nest an element inside a container:
      </p>
      <ol>
        <li>Select the container element on the canvas.</li>
        <li>In the Components tab, click a block type. The new element is added as a child of the selected container.</li>
        <li>For Tabs, the new element is added to the currently active tab's children.</li>
      </ol>
    </>
  );
}
