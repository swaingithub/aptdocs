export default function Collections() {
  return (
    <>
      <h1>Data Collections</h1>

      <p>
        Collections are structured data tables in your app. Think of them as mini-databases
        with named fields and records. They power the Table and List blocks, and can be
        manipulated by action types like <code>db_add</code> and <code>db_delete</code>.
      </p>

      <h2>Adding a Collection</h2>
      <ol>
        <li>Open the <strong>Settings tab</strong> (gear icon) in the left sidebar.</li>
        <li>Find the <strong>Data Collections</strong> section.</li>
        <li>Enter a <strong>collection name</strong> (e.g., "Products", "Tasks", "Users") in the text input.</li>
        <li>Click the <strong>plus (+)</strong> button. The collection appears in the list below.</li>
        <li>Initially, it has <strong>no fields and no records</strong>. Click <strong>"Manage Data"</strong> to add fields and records.</li>
      </ol>

      <h2>Managing Fields</h2>
      <p>
        Each collection has fields that define the structure of its records. Fields have:
      </p>
      <ul>
        <li><strong>Name</strong> — The field identifier (e.g., "Title", "Price", "Status")</li>
        <li><strong>Type</strong> — One of: <code>text</code>, <code>number</code>, <code>boolean</code></li>
      </ul>
      <p>
        To manage fields, open the <strong>Manage Data</strong> modal for a collection:
      </p>
      <ol>
        <li>Click the <strong>"Manage Data"</strong> button next to a collection name.</li>
        <li>In the modal, you see the current fields listed. If empty, you see "No fields added yet."</li>
        <li>To <strong>add a field</strong>: click "Add Field", enter the field name, select the type.</li>
        <li>To <strong>remove a field</strong>: click the trash icon next to the field.</li>
        <li>Fields appear as columns in Table blocks and as properties in List blocks.</li>
      </ol>

      <h2>Managing Records</h2>
      <p>
        Records are the actual data rows in a collection. You can add, edit, and delete records
        in the same Manage Data modal.
      </p>

      <h3>Add a Record</h3>
      <ol>
        <li>In the Manage Data modal, scroll to the <strong>Records</strong> section at the bottom.</li>
        <li>Click <strong>"Add Record"</strong>. A new row appears with input fields for each column.</li>
        <li>Fill in the values and click <strong>"Save"</strong>.</li>
        <li>The record is added to the collection and appears in any Table/List blocks bound to this collection.</li>
      </ol>

      <h3>Edit a Record</h3>
      <ol>
        <li>In the Manage Data modal, find the record in the records list.</li>
        <li>Click the <strong>edit icon</strong> (pencil) next to the record.</li>
        <li>Update the field values and click <strong>"Save"</strong>.</li>
      </ol>

      <h3>Delete a Record</h3>
      <ol>
        <li>In the Manage Data modal, click the <strong>trash icon</strong> next to the record.</li>
        <li>The record is removed immediately.</li>
      </ol>

      <h2>Using Collections in Blocks</h2>
      <p>Two block types can display collection data:</p>

      <h3>Table Block</h3>
      <ol>
        <li>Add a <strong>Table</strong> block from the Components tab (Data category).</li>
        <li>Select the table on the canvas.</li>
        <li>In the Right Inspector → <strong>Content</strong> tab, set:
          <ul>
            <li><strong>Data Source</strong> — The collection name (e.g., "Tasks")</li>
            <li><strong>Columns</strong> — Which fields to display (e.g., "Title, Priority, Status")</li>
          </ul>
        </li>
        <li>The table renders all records in the collection dynamically. Records added/removed via actions update the table in real time.</li>
      </ol>

      <h3>List Block</h3>
      <ol>
        <li>Add a <strong>List</strong> block from the Components tab (Data category).</li>
        <li>Select the list on the canvas.</li>
        <li>In the Right Inspector → <strong>Content</strong> tab, set:
          <ul>
            <li><strong>Data Source</strong> — The collection name</li>
          </ul>
        </li>
      </ol>

      <h2>Modifying Collections with Actions</h2>
      <p>
        You can add and delete records programmatically using actions on buttons:
      </p>

      <h3>Adding a Record (db_add)</h3>
      <ol>
        <li>Add a Button block to the page.</li>
        <li>Select the button and open the Right Inspector → <strong>Actions</strong> tab.</li>
        <li>Set <code>onClick</code> action type to <strong>db_add</strong>.</li>
        <li>Set <strong>Collection</strong> to the target collection name.</li>
        <li>Set <strong>Data</strong> to a formula string that evaluates to the record values. For example, when using state variables: <code>{'{state:taskTitle}'},{'{state:taskPriority}'}</code></li>
      </ol>

      <h3>Deleting a Record (db_delete)</h3>
      <ol>
        <li>Add a Button block to the page.</li>
        <li>Select the button and open the Right Inspector → <strong>Actions</strong> tab.</li>
        <li>Set <code>onClick</code> action type to <strong>db_delete</strong>.</li>
        <li>Set <strong>Collection</strong> to the target collection name.</li>
      </ol>

      <blockquote>
        <code>db_add</code> and <code>db_delete</code> actions work in the standalone HTML export
        and in Play Mode. They use an in-memory store backed by localStorage.
        The store key is <code>apt_&lt;appName&gt;_db</code>.
      </blockquote>

      <h2>Deleting a Collection</h2>
      <ol>
        <li>In the Settings tab → Data Collections section, find the collection you want to delete.</li>
        <li>Click the <strong>trash icon</strong> next to the collection name.</li>
        <li>The collection and all its data are removed. Any blocks bound to this collection will show empty data.</li>
      </ol>
    </>
  );
}
