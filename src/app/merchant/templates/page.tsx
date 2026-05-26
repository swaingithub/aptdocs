export default function Templates() {
  return (
    <>
      <h1>Templates</h1>

      <p>
        Apt comes with two built-in templates. You can load them from the
        <strong>Projects tab</strong> (folder icon) in the left sidebar.
      </p>

      <h2>My Mobile App (Default)</h2>
      <p>
        This is the template loaded automatically when you first open the editor.
        It provides a simple starting point with a hero layout.
      </p>

      <h3>Structure</h3>
      <table>
        <thead>
          <tr><th>Item</th><th>Details</th></tr>
        </thead>
        <tbody>
          <tr><td>App Name</td><td>"My Mobile App"</td></tr>
          <tr><td>Pages</td><td>1 page: "Home"</td></tr>
          <tr><td>Collections</td><td>None</td></tr>
          <tr><td>Global States</td><td>None</td></tr>
        </tbody>
      </table>

      <h3>Home Page Layout</h3>
      <pre>
{`Container "Header"
  ├── Heading "My App" (fontSize: 20, fontWeight: 700)
  └── Icon "Menu" (iconSize: 24)

Container "Content"
  └── Text "Welcome to your mobile app..." (fontSize: 14)

Grid (2 columns)
  ├── Card "Card 1"
  │   ├── Icon "Smartphone"
  │   └── Text "Feature"
  └── Card "Card 2"
      ├── Icon "Bell"
      └── Text "Alerts"`}
      </pre>

      <h2>FlowTask Visual Board (Task Tracker)</h2>
      <p>
        A fully functional task management board demonstrating Apt's advanced features:
        data collections, global state variables, form handling, dynamic data tables, and custom scripts.
      </p>

      <h3>Structure</h3>
      <table>
        <thead>
          <tr><th>Item</th><th>Details</th></tr>
        </thead>
        <tbody>
          <tr><td>App Name</td><td>"FlowTask Visual Board"</td></tr>
          <tr><td>Pages</td><td>1 page: "Workspace Board"</td></tr>
          <tr><td>Collections</td><td>1: "Tasks" (fields: Title, Priority, Status, with 4 sample records)</td></tr>
          <tr><td>Global States</td><td>2: <code>taskTitle</code> (string), <code>taskPriority</code> (string, default "Medium")</td></tr>
        </tbody>
      </table>

      <h3>How It Works</h3>
      <p>The template builds a task backlog board:</p>
      <ol>
        <li><strong>Create Backlog Task form</strong> — A form with:
          <ul>
            <li>Text input for "Task Description" — its <code>onChange</code> action updates the <code>taskTitle</code> state variable</li>
            <li>Select for "Priority" — options: High, Medium, Low. Its <code>onChange</code> action updates the <code>taskPriority</code> state variable</li>
            <li>Button "+ Append Task" — its <code>onClick</code> action is a custom script that adds a new record to the Tasks collection using the current state values</li>
          </ul>
        </li>
        <li><strong>Task List (Dynamic Collection)</strong> — A table block with:
          <ul>
            <li><code>dataSource</code> set to "Tasks"</li>
            <li>Columns: Title, Priority, Status</li>
            <li>Renders all records in the Tasks collection dynamically</li>
          </ul>
        </li>
      </ol>

      <h3>Sample Data</h3>
      <p>The Tasks collection comes with 4 sample records:</p>
      <table>
        <thead>
          <tr><th>Title</th><th>Priority</th><th>Status</th></tr>
        </thead>
        <tbody>
          <tr><td>Design new onboarding flow</td><td>High</td><td>Backlog</td></tr>
          <tr><td>Fix login bug on iOS</td><td>High</td><td>In Progress</td></tr>
          <tr><td>Update privacy policy</td><td>Medium</td><td>Backlog</td></tr>
          <tr><td>Research competitor features</td><td>Low</td><td>Done</td></tr>
        </tbody>
      </table>

      <h3>The Custom Script Action</h3>
      <p>
        The "+ Append Task" button uses a <code>script</code> action type with this JavaScript:
      </p>
      <pre>
{`const col = this.collections?.Tasks;
if (col && this.state?.taskTitle?.trim()) {
  col.add({
    Title: this.state.taskTitle,
    Priority: this.state.taskPriority,
    Status: "Backlog"
  });
  this.state.taskTitle = "";
}`}
      </pre>
      <p>
        This script runs in the standalone HTML export context. It accesses the
        <code>this.collections</code> and <code>this.state</code> objects to manipulate
        data and update the UI.
      </p>

      <h2>Loading a Template</h2>
      <ol>
        <li>Open the <strong>Projects tab</strong> (folder icon) in the left sidebar.</li>
        <li>Scroll down to see the template buttons below your project list.</li>
        <li>Click <strong>"Load Inventory Dashboard"</strong> or <strong>"Load Task Tracker"</strong>.</li>
        <li>The current project is replaced with the template. Any unsaved changes are lost (autosave preserves them in localStorage).</li>
      </ol>
      <blockquote>
        Templates replace your current project entirely. Export your work (Export button in top bar)
        before loading a template if you want to keep it.
      </blockquote>
    </>
  );
}
